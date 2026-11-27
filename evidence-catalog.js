'use strict';

(() => {
  function validate(entries, glyphs) {
    const errors = [];
    const hasText = (value) => typeof value === 'string' && Boolean(value.trim());

    function uniqueIds(items, path, readId = (item) => item.id) {
      const ids = new Set();
      items.forEach((item, index) => {
        const id = readId(item);
        if (!hasText(id)) errors.push(`${path}[${index}] has no ID`);
        else if (ids.has(id)) errors.push(`${path} has duplicate ID ${id}`);
        else ids.add(id);
      });
      return ids;
    }

    const entryIds = uniqueIds(entries, 'entries');
    for (const entry of entries) {
      const path = entry.id;
      const frames = entry.frames ?? [];
      const examples = entry.examples ?? [];
      const senses = entry.kind === 'material' ? entry.readings ?? [] : entry.meanings ?? [];
      const sourceIds = uniqueIds(entry.sources ?? [], `${path}.sources`);
      const exampleIds = uniqueIds(examples, `${path}.examples`);
      uniqueIds(senses, `${path}.senses`);
      uniqueIds(frames, `${path}.frames`);
      const witnesses = uniqueIds(entry.witnesses ?? [], `${path}.witnesses`, (key) => key);

      function validateSource(sourceId, location) {
        if (!sourceIds.has(sourceId)) errors.push(`${location} references missing source ${sourceId}`);
      }

      function validateGlyph(key, location) {
        if (!Object.hasOwn(glyphs, key)) errors.push(`${location} references missing glyph ${key}`);
      }

      function validateFrame(item, location) {
        if (item.frame === undefined) {
          if (item.highlight !== undefined) errors.push(`${location} sets a highlight without a frame`);
          return;
        }
        if (!Number.isInteger(item.frame) || !frames[item.frame]) {
          errors.push(`${location} references missing frame ${item.frame}`);
          return;
        }
        const lines = frames[item.frame].display?.split('\n') ?? [];
        if (item.highlight !== undefined && !lines.includes(item.highlight)) {
          errors.push(`${location} references an excerpt absent from frame ${item.frame}`);
        }
      }

      for (const witness of witnesses) validateGlyph(witness, `${path}.witnesses`);
      for (const frame of frames) {
        const location = `${path}.frames.${frame.id}`;
        for (const key of [frame.glyph, frame.compareWith, frame.shapeMarks?.glyph]) {
          if (key !== undefined) validateGlyph(key, location);
        }
        for (const sourceId of frame.sourceIds ?? []) validateSource(sourceId, location);
        for (const citation of frame.citations ?? []) validateSource(citation.sourceId, location);
        if (frame.visual === 'text' && frame.citations && frame.display?.split('\n').length !== frame.citations.length) {
          errors.push(`${location} does not have one citation per displayed line`);
        }
      }
      for (const example of examples) {
        const location = `${path}.examples.${example.id}`;
        if (!hasText(example.text) || !hasText(example.citation)) errors.push(`${location} needs text and a citation`);
        validateSource(example.sourceId, location);
        validateFrame(example, location);
      }
      for (const sense of senses) {
        const location = `${path}.senses.${sense.id}`;
        if (sense.sourceId !== undefined) validateSource(sense.sourceId, location);
        validateFrame(sense, location);
        for (const id of sense.examples ?? []) {
          if (!exampleIds.has(id)) errors.push(`${location} references missing example ${id}`);
        }
      }
      for (const relation of entry.relations ?? []) {
        const location = `${path}.relations.${relation.label}`;
        if (relation.id !== undefined && !entryIds.has(relation.id)) errors.push(`${location} references missing entry ${relation.id}`);
        if (relation.sourceId !== undefined) validateSource(relation.sourceId, location);
        if (!relation.url && relation.sourceId === undefined) errors.push(`${location} needs a source`);
      }
    }
    return errors;
  }

  window.AncientEvidenceCatalog = { validate };
})();
