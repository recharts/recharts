import{R as t}from"./iframe-Bgj4at4F.js";import{E as a}from"./RechartsWrapper-BEZ-Wmag.js";import{R as p}from"./zIndexSlice-u8ZIlwen.js";import{C as n}from"./ComposedChart-BnWG3TGS.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-DHQJliAl.js";import{X as l}from"./XAxis-CJNLUuJp.js";import{Y as h}from"./YAxis-spnfPfQo.js";import{L as c}from"./Legend-DBBbwYVU.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DAyv3K1w.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DN6JPRO7.js";import"./redux-toolkit.esm-BACapvj0.js";import"./index-DYk5A3D5.js";import"./index-BjyijXbq.js";import"./polarAxisSelectors-C6sbGXlA.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-yaoyW1mg.js";import"./index-BQeuJ9cU.js";import"./renderedTicksSlice-DbQ_tojj.js";import"./index-mpV7nhNA.js";import"./fillDefinitions-BrNxpnxz.js";import"./CartesianChart-BTUitnaf.js";import"./chartDataContext-CN1ytR4V.js";import"./CategoricalChart-BbQRJscl.js";import"./once-Cymp7K-m.js";import"./Layer-CMxgPNq9.js";import"./Curve-BlKpQXLB.js";import"./types-DJkedUzp.js";import"./step-BQ_8xeTq.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-D07PK0xZ.js";import"./useAnimationId-CtRPExwq.js";import"./dataEntryStyles-BXFG5mdI.js";import"./Label-C67ytEcV.js";import"./Text-ff-xIzoB.js";import"./ZIndexLayer-UOpz8Qct.js";import"./ActivePoints-c_7aY7Mo.js";import"./Dot-DNArOqA0.js";import"./Symbols-BNDoJlWQ.js";import"./symbol-CGN_RRTw.js";import"./activeStyles-CoDN-nuA.js";import"./ErrorBarContext-DgfjeAvq.js";import"./SetGraphicalItem-L6OcSY8l.js";import"./useIsDotOffScreen-BU-hM9Cy.js";import"./ActiveShapeUtils-CjU5FxJ9.js";import"./useEffectiveDataKey-B2nzJqqd.js";import"./CartesianAxis-DFaOu9x3.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const gt={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ut=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,ut as __namedExportsOrder,gt as default};
