import{R as t}from"./iframe-A-foZta4.js";import{x as a}from"./RechartsWrapper-yoyIfqnz.js";import{R as p}from"./zIndexSlice-C5qbPKzZ.js";import{C as n}from"./ComposedChart-C-lKyt-r.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-BMOKk6FA.js";import{X as l}from"./XAxis-DlAptGka.js";import{Y as h}from"./YAxis-D7GJ44fm.js";import{L as c}from"./Legend-GysJckY7.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BGnmI2y3.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BaRNDyuJ.js";import"./redux-toolkit.esm-o1XZ-uQ8.js";import"./index-3E39IIjm.js";import"./index-Cpt_Cdkb.js";import"./polarAxisSelectors-CYq6Onjv.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D9Tuf-qP.js";import"./index-Bj7HWga0.js";import"./renderedTicksSlice-CL0s9C_d.js";import"./index-BJaUbOTx.js";import"./fillDefinitions-BCXSagno.js";import"./CartesianChart-DDP13SYN.js";import"./chartDataContext-D8h7tiPx.js";import"./CategoricalChart-B0AI6LQ8.js";import"./getRadiusAndStrokeWidthFromDot-699FVeGr.js";import"./Layer--ZX55jr7.js";import"./Curve-BdgdtXfk.js";import"./types-V-ms4sQE.js";import"./step-B9XlgjqW.js";import"./path-BBMZd4YL.js";import"./useAnimationId-Dd1KTuBe.js";import"./dataEntryStyles-DEvbnSqt.js";import"./Label-wBjqI8hd.js";import"./Text-DEPkMtKQ.js";import"./ZIndexLayer-CxCwf7TH.js";import"./ActivePoints-DIV9-T5x.js";import"./Dot-DsA6kBOn.js";import"./activeStyles-B501Fqla.js";import"./Symbols-DVB3KGbt.js";import"./symbol-Bs5H7Cl7.js";import"./ErrorBarContext-CwL0OWdD.js";import"./SetGraphicalItem-BYtf4k54.js";import"./ActiveShapeUtils-DRBTVhoK.js";import"./useEffectiveDataKey-D_Pzn0Hy.js";import"./CartesianAxis-DDa77Ydo.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
  name: 'usePlotAreaExample',
  render: (args: Args) => {
    return <ResponsiveContainer width={args.width} height={args.height}>
        <ComposedChart data={pageData} margin={args.margin} style={args.style}>
          <Line dataKey="pv" />
          <XAxis dataKey="name" />
          <YAxis />
          <Legend />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  args: {
    width: '100%',
    height: 400,
    margin: {
      top: 30,
      right: 170,
      bottom: 30,
      left: 120
    },
    style: {
      border: '1px solid #ccc'
    }
  }
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,ct as __namedExportsOrder,ht as default};
