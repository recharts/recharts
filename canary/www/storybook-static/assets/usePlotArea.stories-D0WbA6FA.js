import{R as t}from"./iframe-BKbzpc9F.js";import{x as a}from"./RechartsWrapper-DmdrEyUY.js";import{R as p}from"./zIndexSlice-whSzxLuy.js";import{C as n}from"./ComposedChart-BQdhAsyL.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-FTHzq7I5.js";import{X as l}from"./XAxis-DcJx7B7q.js";import{Y as h}from"./YAxis-BVumdnyZ.js";import{L as c}from"./Legend-BnExI1gZ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BhzQLT97.js";import"./get-DkFe6FfX.js";import"./axisSelectors-zXyD4Hry.js";import"./redux-toolkit.esm-B63v5tK6.js";import"./index-DZH3ERku.js";import"./index-B4D3SGAq.js";import"./polarAxisSelectors-B9XmhM5D.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CKeBO3Zh.js";import"./index-cufGirDL.js";import"./renderedTicksSlice-D7T-ckGs.js";import"./index-DVNcEziL.js";import"./fillDefinitions-DP-IIanh.js";import"./CartesianChart-B6UpJCKi.js";import"./chartDataContext-BfzHPWfm.js";import"./CategoricalChart-CAdKp0SV.js";import"./useIsDotOffScreen-BLTyt6hI.js";import"./dataEntryStyles-_T3_AIMW.js";import"./Label-CwqB9uS2.js";import"./Text-DrxIdZGX.js";import"./ZIndexLayer-DqVfkzfH.js";import"./Layer-LqrRcF8c.js";import"./Curve-Di9sGgU7.js";import"./types-CQGbymIq.js";import"./step-Crp2aZw5.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CBalTV-K.js";import"./ActivePoints-Bart4qM-.js";import"./Dot-D7OTV4T4.js";import"./Symbols-DQrXZ8Fe.js";import"./symbol-DTxJ33kn.js";import"./activeStyles-C6w9r86G.js";import"./ErrorBarContext-CExw3_fe.js";import"./SetGraphicalItem-D6m8XRnx.js";import"./ActiveShapeUtils-CybG6HPt.js";import"./useEffectiveDataKey-bGrkve_B.js";import"./CartesianAxis-DxPBZBK-.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
