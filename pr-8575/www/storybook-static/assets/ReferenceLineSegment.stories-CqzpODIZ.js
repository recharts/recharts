import{R as e}from"./iframe-4f-HFhlM.js";import{R as i}from"./zIndexSlice-drPmQnrg.js";import{C as n}from"./ComposedChart-BLS2Aus0.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-B50yKD_A.js";import{X as s}from"./XAxis-og0b5jSx.js";import{Y as c}from"./YAxis-DOgKh653.js";import{L as d}from"./Line-BNRX8ri6.js";import{R as g}from"./ReferenceLine-DvEtrlJq.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DacfeUZu.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BsJcpSxt.js";import"./index-CeGp_-pT.js";import"./index-DX-ld6XH.js";import"./RechartsWrapper-u5kpO-su.js";import"./axisSelectors-DmtGRrY-.js";import"./polarAxisSelectors-QV0CrjkS.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-VGCAuFiR.js";import"./index-93QH3YGy.js";import"./renderedTicksSlice-DtNMbEC3.js";import"./index-CksMd-09.js";import"./fillDefinitions-B1tpgbHE.js";import"./CartesianChart-BsiS_Jj5.js";import"./chartDataContext-C19MtRPO.js";import"./CategoricalChart-Drz8Ce9c.js";import"./CartesianAxis-DLWd-Zt-.js";import"./tags-1ets24TJ.js";import"./Layer-D_1A07Nk.js";import"./Text-D71TzYZQ.js";import"./ZIndexLayer-D-TJMJ-r.js";import"./Label-BiFEraMA.js";import"./types-B5wgVtcJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-DCMaNEYD.js";import"./Curve-2kKnA95A.js";import"./step-B4oZuCXq.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DZpUzi2C.js";import"./dataEntryStyles-DYKNxdkM.js";import"./ActivePoints-DPb5-0ob.js";import"./Dot-BerVss0g.js";import"./activeStyles-D2t55v_i.js";import"./Symbols-DXj4VI75.js";import"./symbol-joxTVR-o.js";import"./ErrorBarContext-R14U8pdj.js";import"./SetGraphicalItem-DII3n6sf.js";import"./ActiveShapeUtils-BsghpWA3.js";import"./useEffectiveDataKey-DEsdYQ8Y.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(m=(o=t.parameters)==null?void 0:o.docs)==null?void 0:m.source}}};export{t as Segment,ge as __namedExportsOrder,de as default};
