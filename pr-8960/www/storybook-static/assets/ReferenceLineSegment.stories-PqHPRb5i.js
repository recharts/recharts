import{R as e}from"./iframe-DjEsjjeD.js";import{R as i}from"./zIndexSlice-BUN22SHM.js";import{C as n}from"./ComposedChart-RKedjzIF.js";import{p}from"./Page-Cj8EiXz7.js";import{C as a}from"./CartesianGrid-xtCQUxNa.js";import{X as s}from"./XAxis-DrBOxCES.js";import{Y as c}from"./YAxis-DrwgToh-.js";import{L as d}from"./Line-D6l8Vsa3.js";import{R as g}from"./ReferenceLine-D7-GyGcC.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-By7U30fT.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DGkSKs_N.js";import"./index-51nmizKt.js";import"./index-CJ4Ofh12.js";import"./RechartsWrapper-BmoaZIPh.js";import"./axisSelectors-DX_YMat_.js";import"./viewport-D0pbKgUB.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CMN38QhF.js";import"./index-C2lj20R4.js";import"./renderedTicksSlice-D8hDfe74.js";import"./index-_eoJPofn.js";import"./fillDefinitions-1_vbh9cH.js";import"./CartesianChart-QXeQMyHb.js";import"./chartDataContext-C8ZKTd_y.js";import"./CategoricalChart-fvQthSBq.js";import"./getTicks-BLh4-UMa.js";import"./Text-C7USCPSF.js";import"./ZIndexLayer-DEaP-Hlr.js";import"./CartesianAxis-DNSV1HQW.js";import"./tags-1ets24TJ.js";import"./Layer-CmKqPBI7.js";import"./Label-CpPUBAdY.js";import"./types-DkM8krWp.js";import"./zoomAnimationRegistry-ClUZOoCR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-DcCRvgZc.js";import"./step-P2GXuoDd.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DtKP4ECr.js";import"./dataEntryStyles-TjUZ-xNO.js";import"./ActivePoints-DEAgRwdT.js";import"./Dot-qud5kmFy.js";import"./Symbols-BAgpewd6.js";import"./symbol-CbTAEUJ6.js";import"./activeStyles-BEBYnh03.js";import"./ErrorBarContext-DHqaMNb9.js";import"./SetGraphicalItem-DnX7t-On.js";import"./useIsDotOffScreen-Cvzg9KLS.js";import"./ActiveShapeUtils-C_VGqoip.js";import"./useEffectiveDataKey-V_O3tiSR.js";import"./CartesianScaleHelper-C9Oze4oB.js";const he={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(a,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},le=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(m=(o=t.parameters)==null?void 0:o.docs)==null?void 0:m.source}}};export{t as Segment,le as __namedExportsOrder,he as default};
