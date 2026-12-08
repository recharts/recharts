import{R as t}from"./iframe-Dg962OOE.js";import{x as a}from"./RechartsWrapper-h6FxJx0I.js";import{R as p}from"./zIndexSlice-NEUv1nSG.js";import{C as n}from"./ComposedChart-Bux-s6Dg.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-DUqg3sDT.js";import{X as l}from"./XAxis-B4eBpFhr.js";import{Y as h}from"./YAxis-BvoU4DF0.js";import{L as c}from"./Legend-NcCr5z_3.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dk372i2S.js";import"./get-cmkoey9f.js";import"./axisSelectors-DHXsc6dX.js";import"./redux-toolkit.esm-BNgRbfxm.js";import"./index-DsC_2qE7.js";import"./index-CYxIf5h3.js";import"./polarAxisSelectors-BqEi16ba.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BkEah9JZ.js";import"./index-C4iOi5-m.js";import"./index-BgHSLIrK.js";import"./renderedTicksSlice-BSynn5Xr.js";import"./index-CNAJWgRh.js";import"./fillDefinitions-DRAvggfX.js";import"./CartesianChart-CuFCngbl.js";import"./chartDataContext-DLlBwovh.js";import"./CategoricalChart-ZJNf7ers.js";import"./getRadiusAndStrokeWidthFromDot-ttyw2wX1.js";import"./Layer-CyG9CQx4.js";import"./Curve-ut59z3Ex.js";import"./types-B5Jiho_R.js";import"./step-xmw-RAxf.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-B6vsLUn3.js";import"./useAnimationId-B_p9iaPp.js";import"./dataEntryStyles-g17TAK6Z.js";import"./Label-6z6vnijk.js";import"./Text-B_LuojxQ.js";import"./ZIndexLayer-Bzv5NFAf.js";import"./ActivePoints-D3FQucVp.js";import"./Dot-NrzofYqF.js";import"./activeStyles-CNe184qR.js";import"./Symbols-Cu0ntohX.js";import"./symbol-Bqzk9znQ.js";import"./ErrorBarContext-BR_4YG5f.js";import"./SetGraphicalItem-0za3WpfG.js";import"./ActiveShapeUtils-BACljKSu.js";import"./useEffectiveDataKey-kM_jF42p.js";import"./CartesianAxis-eMhrNBLc.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-DJdwIAF1.js";import"./uniqBy-CX3wqu0J.js";import"./iteratee-DinSIdW3.js";import"./isArguments-_UahSLK6.js";const gt={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ut=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
