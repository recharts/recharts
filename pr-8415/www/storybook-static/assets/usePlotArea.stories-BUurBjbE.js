import{R as t}from"./iframe-YES2Ckz3.js";import{z as a}from"./RechartsWrapper-I1DhdpQj.js";import{R as p}from"./zIndexSlice-C5d_cOtr.js";import{C as n}from"./ComposedChart-BhSd27yf.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-aqYXVGhj.js";import{X as l}from"./XAxis-D5ToUURY.js";import{Y as h}from"./YAxis-Tl6FPEN-.js";import{L as c}from"./Legend-B1OJMB0M.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-2GmAlAKa.js";import"./get-cmkoey9f.js";import"./axisSelectors-DUTGQ1iL.js";import"./redux-toolkit.esm-DQJpilqE.js";import"./index-0mbndSKq.js";import"./index-Bbc2dnkx.js";import"./polarAxisSelectors-Dg0UIG7h.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Bv6kkPpe.js";import"./index-B1I4JYMt.js";import"./index-BgHyqKbf.js";import"./renderedTicksSlice-B6ecnPoX.js";import"./index-DHILt8A8.js";import"./fillDefinitions-C4EKro_k.js";import"./CartesianChart-clapyJz8.js";import"./chartDataContext-NkinOLo6.js";import"./CategoricalChart-BNX_4yzd.js";import"./getRadiusAndStrokeWidthFromDot-D7i5BLUL.js";import"./Layer-BF9H629b.js";import"./Curve-B2J3Li1S.js";import"./types-CuouPOH9.js";import"./step-lAqUi-fr.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-zO9XGZHR.js";import"./dataEntryStyles-Brzb6BmP.js";import"./Label-kUxlwAH4.js";import"./Text-s3P3s4ya.js";import"./ZIndexLayer-CsNWDCff.js";import"./ActivePoints-Dmx0vxo7.js";import"./Dot-BwA6kO6q.js";import"./activeStyles-DAi2um31.js";import"./useAnimationId-3zORUpbE.js";import"./Symbols-DozNVu49.js";import"./symbol-Dtrbk_4t.js";import"./ErrorBarContext-DcUzibLm.js";import"./SetGraphicalItem-D5kETFZy.js";import"./ActiveShapeUtils-CoDkLHPZ.js";import"./useEffectiveDataKey-DF_6F6w4.js";import"./CartesianAxis-CypXyGaK.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-DNRmoPCl.js";import"./uniqBy-BKBx2lGT.js";import"./iteratee-DbNTRSMO.js";import"./isArguments-D_mRQkS-.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
