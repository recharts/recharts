import{R as t}from"./iframe-BS2xPZAd.js";import{E as a}from"./RechartsWrapper-B-1nyQOu.js";import{R as p}from"./zIndexSlice-1iJAenVc.js";import{C as n}from"./ComposedChart-BixBO5C9.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-79Ee9xUe.js";import{X as l}from"./XAxis-DgfbMA2w.js";import{Y as h}from"./YAxis-D0gf0i6c.js";import{L as c}from"./Legend-BRJr3rL2.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DdOMSJ0m.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DVh4OuFv.js";import"./redux-toolkit.esm-C2Vurz1g.js";import"./index-CQO33So0.js";import"./index-tHDsWRb5.js";import"./viewport-DsXZFJ4C.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-C0f96lGl.js";import"./index-DK_Q4Hw2.js";import"./renderedTicksSlice-U3ny0jsf.js";import"./index-DkdpiFMR.js";import"./fillDefinitions-C9sHCual.js";import"./CartesianChart-D1B5SC_g.js";import"./chartDataContext-Cu93LmI0.js";import"./CategoricalChart-DFSxJ1Dd.js";import"./once-Cymp7K-m.js";import"./Layer-cwwM15BN.js";import"./Curve-Dfm4uTFB.js";import"./types-1vaV77eC.js";import"./step-DRyAJtYv.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-Bv-f4fJr.js";import"./useAnimationId-C4DTpbeN.js";import"./dataEntryStyles-DEC-l41q.js";import"./Label-UrFlOWr3.js";import"./Text-D60c4nHR.js";import"./ZIndexLayer-Bc9hRtBv.js";import"./ActivePoints-C_0OMKQO.js";import"./Dot-DCGVKtLC.js";import"./Symbols-DpSkTYQH.js";import"./symbol-BsFfYA3y.js";import"./activeStyles-GDi7fFNA.js";import"./ErrorBarContext-DEY-esoP.js";import"./SetGraphicalItem-E6PJoDI6.js";import"./useIsDotOffScreen-B8aHeqLt.js";import"./ActiveShapeUtils-rkUyg4_w.js";import"./useEffectiveDataKey-C8TCUWBJ.js";import"./CartesianAxis-jPu4gPbD.js";import"./tags-1ets24TJ.js";import"./getTicks-B-oyfCei.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,At as __namedExportsOrder,ut as default};
