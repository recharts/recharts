import{R as t}from"./iframe-BWxgDquU.js";import{x as a}from"./RechartsWrapper-CZe1xViF.js";import{R as p}from"./zIndexSlice-D65TrB-z.js";import{C as n}from"./ComposedChart-BMHb3ok6.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-DY_xuGbb.js";import{X as l}from"./XAxis-CkOPUB0r.js";import{Y as h}from"./YAxis-Dm3JKWpr.js";import{L as c}from"./Legend-D9cMu_EP.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D1yE002U.js";import"./get-DkFe6FfX.js";import"./axisSelectors-C2zUtcIw.js";import"./redux-toolkit.esm-DVYwXG4g.js";import"./index-DSv_Hznu.js";import"./index-CygqkNHA.js";import"./polarAxisSelectors-CLqmoOE_.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-nQLRJi3q.js";import"./index-CTMPsocT.js";import"./renderedTicksSlice-BNw9uIed.js";import"./index-BJ9LTEem.js";import"./fillDefinitions-CydY9E-J.js";import"./CartesianChart-CnynPRWJ.js";import"./chartDataContext-r2uX4kMT.js";import"./CategoricalChart-fz0JSKQc.js";import"./getRadiusAndStrokeWidthFromDot-DSAA0-cq.js";import"./Layer-DRCBnH0c.js";import"./Curve-BT-RfFuG.js";import"./types-Brg_LDb3.js";import"./step-Da3mqgJZ.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CVFmVX72.js";import"./dataEntryStyles-Co_VzMGe.js";import"./Label-DTaBbQws.js";import"./Text-D-gBizvA.js";import"./ZIndexLayer-CclaEQAp.js";import"./ActivePoints-CIIeZAq8.js";import"./Dot-CkE2V3NK.js";import"./activeStyles-H1-HBSo5.js";import"./Symbols-j1Wh1IE9.js";import"./symbol-BBvqZDkm.js";import"./ErrorBarContext-8m__dB4S.js";import"./SetGraphicalItem-tE-reWPp.js";import"./ActiveShapeUtils-DHV33kPA.js";import"./useEffectiveDataKey-CeBJcU-3.js";import"./CartesianAxis-DdU_C8_e.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
