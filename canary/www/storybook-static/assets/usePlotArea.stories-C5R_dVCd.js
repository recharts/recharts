import{R as t}from"./iframe-DyBV2mI_.js";import{x as a}from"./RechartsWrapper-BIsW3x3q.js";import{R as p}from"./zIndexSlice-DLfQjP_w.js";import{C as n}from"./ComposedChart-CFxaXdpu.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-BP-x7pZm.js";import{X as l}from"./XAxis-BbyLJeEy.js";import{Y as h}from"./YAxis-Chcdw-Xp.js";import{L as c}from"./Legend-C3hi0M0o.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CDX6pAov.js";import"./get-cmkoey9f.js";import"./axisSelectors-BQ1z9j9P.js";import"./redux-toolkit.esm-FB-WAGaG.js";import"./index-Dt6eFUPw.js";import"./index-BVPnsByl.js";import"./polarAxisSelectors-DzNhBx7U.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-7JpMUGO3.js";import"./index-DRD6jef1.js";import"./index-dAAr4Ymw.js";import"./renderedTicksSlice--l3f3Bwo.js";import"./index-BaK4wFtT.js";import"./fillDefinitions-CW2CjTmB.js";import"./CartesianChart-BrnS5PnU.js";import"./chartDataContext-OhPEEELT.js";import"./CategoricalChart-CeOKTw1D.js";import"./getRadiusAndStrokeWidthFromDot-CQIEDE22.js";import"./Layer-Dx0NtBQ5.js";import"./Curve-BIV2Q90l.js";import"./types-Blkc_O9S.js";import"./step-u6Vpgo-8.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-dxsJOMhW.js";import"./dataEntryStyles-C6zY_ed5.js";import"./Label-62X-Fp1o.js";import"./Text-BS3g4wrc.js";import"./ZIndexLayer-1JmuSZOQ.js";import"./ActivePoints-CQ_D5W8Z.js";import"./Dot-MM1aCWz9.js";import"./activeStyles-DbxuyozD.js";import"./useAnimationId-D4-u5QNn.js";import"./Symbols-DzqTWIyH.js";import"./symbol-BdPgkXNH.js";import"./ErrorBarContext-B7O_0930.js";import"./SetGraphicalItem-C7b2sY1B.js";import"./ActiveShapeUtils-CPiHb3xD.js";import"./useEffectiveDataKey-DcDuexdL.js";import"./CartesianAxis-CBan6fv_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-BVj7rgpd.js";import"./uniqBy-DjZs61Ks.js";import"./iteratee-BCJVgWEt.js";import"./isArguments-D_mRQkS-.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
