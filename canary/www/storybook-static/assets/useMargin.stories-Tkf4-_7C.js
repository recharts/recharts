import{R as r}from"./iframe-CRI-s_VR.js";import{q as a,R as n}from"./zIndexSlice-CJzYzqLB.js";import{C as p}from"./ComposedChart-ClERJUU8.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as g}from"./Line-B5-Fu_Ut.js";import{X as d}from"./XAxis-svif7B8f.js";import{Y as h}from"./YAxis-C0Z6Lieq.js";import{L as c}from"./Legend-BvgGq6W2.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DBm1VC2l.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BzQOVD1R.js";import"./index-DLAWzDzB.js";import"./index-zSOqWWK2.js";import"./RechartsWrapper-DY5dWwM1.js";import"./axisSelectors-B6M5cAZT.js";import"./polarAxisSelectors-CSY-T7HB.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CmJsjmjz.js";import"./index-BbybdsZK.js";import"./renderedTicksSlice-DdaMGCAN.js";import"./index-GMlzOelA.js";import"./fillDefinitions-ffn-gQpo.js";import"./CartesianChart-Bg4frQtm.js";import"./chartDataContext-DySLBeNR.js";import"./CategoricalChart-DbImi5Ml.js";import"./getRadiusAndStrokeWidthFromDot-CJmldMJY.js";import"./Layer-CMrZgKdn.js";import"./Curve-ClZaq8Q9.js";import"./types-Dvxlu7HY.js";import"./step-B9HuswIc.js";import"./path-BBMZd4YL.js";import"./useAnimationId-uy-uN1ve.js";import"./dataEntryStyles-CgoTqq9P.js";import"./Label-t7W1aGp0.js";import"./Text-DjEFEp56.js";import"./ZIndexLayer-DRo4lx2e.js";import"./ActivePoints-Dc6IoQd3.js";import"./Dot-DloWDNj6.js";import"./activeStyles-SpEaJlaZ.js";import"./Symbols-BdClyXBc.js";import"./symbol-BYIkr6hg.js";import"./ErrorBarContext-P0OD53YC.js";import"./SetGraphicalItem-Ct0JVK5M.js";import"./ActiveShapeUtils-hg8Z2hVZ.js";import"./useEffectiveDataKey-Bjhswz_p.js";import"./CartesianAxis-DigC5tO3.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const hr={title:"API/hooks/useMargin",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `useMargin` hook to read chart margin in a responsive container."}}}},t={name:"useMargin",render:o=>r.createElement(n,{width:o.width,height:o.height},r.createElement(p,{data:s,margin:o.margin},r.createElement(g,{dataKey:"pv"}),r.createElement(d,{dataKey:"name"}),r.createElement(h,null),r.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120}}},cr=["UseMargin"];var e,i,m;t.parameters={...t.parameters,docs:{...(e=t.parameters)==null?void 0:e.docs,source:{originalSource:`{
  name: 'useMargin',
  render: (args: Args) => {
    return <ResponsiveContainer width={args.width} height={args.height}>
        <ComposedChart data={pageData} margin={args.margin}>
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
    }
  }
}`,...(m=(i=t.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{t as UseMargin,cr as __namedExportsOrder,hr as default};
