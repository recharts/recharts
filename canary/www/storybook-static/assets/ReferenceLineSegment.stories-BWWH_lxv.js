import{R as e}from"./iframe-E7CPHPzi.js";import{R as i}from"./zIndexSlice-D33mr6wa.js";import{C as n}from"./ComposedChart-CG7IGXQ9.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-rBuWcsNb.js";import{X as s}from"./XAxis-CW0sap9A.js";import{Y as c}from"./YAxis-DKjcMIYt.js";import{L as d}from"./Line-O4hZxI4X.js";import{R as g}from"./ReferenceLine-Cn0l7A_6.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BY-4rdQu.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BsKrRe0Y.js";import"./index-Mc2R2vQ0.js";import"./index-eSHdMtDd.js";import"./RechartsWrapper-BfPIHLsp.js";import"./axisSelectors-kh6NpiQf.js";import"./polarAxisSelectors-ba8MXh5w.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B00-9rTI.js";import"./index-Ersdtiir.js";import"./index-DaT_dwJ0.js";import"./renderedTicksSlice-BN7yMAMp.js";import"./index-C8AzqKgz.js";import"./fillDefinitions-CySmHl0X.js";import"./CartesianChart-CmJms_m0.js";import"./chartDataContext-DJQsZZKn.js";import"./CategoricalChart-g-v2f5xc.js";import"./CartesianAxis-DLDVjEHT.js";import"./Layer-DRsF9OJ4.js";import"./Text-CQn60lMg.js";import"./ZIndexLayer-B_A6_mzS.js";import"./Label-I0u_bH3p.js";import"./types-Bh_xuzQz.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-Du4RR4LM.js";import"./Curve-CMAibyOv.js";import"./step-CFTWbcat.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-Dl6s3NgS.js";import"./dataEntryStyles-Bks_dNSd.js";import"./ActivePoints-AMdvzbFA.js";import"./Dot-sGn3uIcA.js";import"./activeStyles-CqqOrfUT.js";import"./useAnimationId-Cd8whVDW.js";import"./Symbols-BoHi-78h.js";import"./symbol-Dj-f3OIN.js";import"./ErrorBarContext-D1OkKx2v.js";import"./SetGraphicalItem-vhEhcK7R.js";import"./ActiveShapeUtils-DpnAluFx.js";import"./useEffectiveDataKey-Bz9DT4DO.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
