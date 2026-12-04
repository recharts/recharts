import{R as e}from"./iframe-DyBV2mI_.js";import{R as i}from"./zIndexSlice-DLfQjP_w.js";import{C as n}from"./ComposedChart-CFxaXdpu.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-D_FntMay.js";import{X as s}from"./XAxis-BbyLJeEy.js";import{Y as c}from"./YAxis-Chcdw-Xp.js";import{L as d}from"./Line-BP-x7pZm.js";import{R as g}from"./ReferenceLine-C9F-asx-.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CDX6pAov.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-FB-WAGaG.js";import"./index-Dt6eFUPw.js";import"./index-BVPnsByl.js";import"./RechartsWrapper-BIsW3x3q.js";import"./axisSelectors-BQ1z9j9P.js";import"./polarAxisSelectors-DzNhBx7U.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-7JpMUGO3.js";import"./index-DRD6jef1.js";import"./index-dAAr4Ymw.js";import"./renderedTicksSlice--l3f3Bwo.js";import"./index-BaK4wFtT.js";import"./fillDefinitions-CW2CjTmB.js";import"./CartesianChart-BrnS5PnU.js";import"./chartDataContext-OhPEEELT.js";import"./CategoricalChart-CeOKTw1D.js";import"./CartesianAxis-CBan6fv_.js";import"./Layer-Dx0NtBQ5.js";import"./Text-BS3g4wrc.js";import"./ZIndexLayer-1JmuSZOQ.js";import"./Label-62X-Fp1o.js";import"./types-Blkc_O9S.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-CQIEDE22.js";import"./Curve-BIV2Q90l.js";import"./step-u6Vpgo-8.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-dxsJOMhW.js";import"./dataEntryStyles-C6zY_ed5.js";import"./ActivePoints-CQ_D5W8Z.js";import"./Dot-MM1aCWz9.js";import"./activeStyles-DbxuyozD.js";import"./useAnimationId-D4-u5QNn.js";import"./Symbols-DzqTWIyH.js";import"./symbol-BdPgkXNH.js";import"./ErrorBarContext-B7O_0930.js";import"./SetGraphicalItem-C7b2sY1B.js";import"./ActiveShapeUtils-CPiHb3xD.js";import"./useEffectiveDataKey-DcDuexdL.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(m=(o=t.parameters)==null?void 0:o.docs)==null?void 0:m.source}}};export{t as Segment,fe as __namedExportsOrder,ge as default};
