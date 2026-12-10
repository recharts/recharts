import{R as e}from"./iframe-A-foZta4.js";import{R as i}from"./zIndexSlice-C5qbPKzZ.js";import{C as n}from"./ComposedChart-C-lKyt-r.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-qgLRxpFo.js";import{X as s}from"./XAxis-DlAptGka.js";import{Y as c}from"./YAxis-D7GJ44fm.js";import{L as d}from"./Line-BMOKk6FA.js";import{R as g}from"./ReferenceLine-JG-luGKp.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BGnmI2y3.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-o1XZ-uQ8.js";import"./index-3E39IIjm.js";import"./index-Cpt_Cdkb.js";import"./RechartsWrapper-yoyIfqnz.js";import"./axisSelectors-BaRNDyuJ.js";import"./polarAxisSelectors-CYq6Onjv.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D9Tuf-qP.js";import"./index-Bj7HWga0.js";import"./renderedTicksSlice-CL0s9C_d.js";import"./index-BJaUbOTx.js";import"./fillDefinitions-BCXSagno.js";import"./CartesianChart-DDP13SYN.js";import"./chartDataContext-D8h7tiPx.js";import"./CategoricalChart-B0AI6LQ8.js";import"./CartesianAxis-DDa77Ydo.js";import"./tags-1ets24TJ.js";import"./Layer--ZX55jr7.js";import"./Text-DEPkMtKQ.js";import"./ZIndexLayer-CxCwf7TH.js";import"./Label-wBjqI8hd.js";import"./types-V-ms4sQE.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-699FVeGr.js";import"./Curve-BdgdtXfk.js";import"./step-B9XlgjqW.js";import"./path-BBMZd4YL.js";import"./useAnimationId-Dd1KTuBe.js";import"./dataEntryStyles-DEvbnSqt.js";import"./ActivePoints-DIV9-T5x.js";import"./Dot-DsA6kBOn.js";import"./activeStyles-B501Fqla.js";import"./Symbols-DVB3KGbt.js";import"./symbol-Bs5H7Cl7.js";import"./ErrorBarContext-CwL0OWdD.js";import"./SetGraphicalItem-BYtf4k54.js";import"./ActiveShapeUtils-DRBTVhoK.js";import"./useEffectiveDataKey-D_Pzn0Hy.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={500}>
        <ComposedChart data={pageData} margin={{
        top: 5,
        right: 30,
        left: 20,
        bottom: 5
      }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis type="number" />
          <Line dataKey="uv" />
          <ReferenceLine segment={[{
          x: 'Page A',
          y: 0
        }, {
          x: 'Page E',
          y: 1500
        }]} />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...(m=(o=t.parameters)==null?void 0:o.docs)==null?void 0:m.source}}};export{t as Segment,ge as __namedExportsOrder,de as default};
