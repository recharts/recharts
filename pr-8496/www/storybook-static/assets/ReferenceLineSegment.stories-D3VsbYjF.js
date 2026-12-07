import{R as e}from"./iframe-BYUfLjyj.js";import{R as i}from"./zIndexSlice-DHUcW_0z.js";import{C as n}from"./ComposedChart-aOT2h0kh.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-D_cLA4r-.js";import{X as s}from"./XAxis-DdsgX-yN.js";import{Y as c}from"./YAxis-CtaOS6vh.js";import{L as d}from"./Line-GHlKhskC.js";import{R as g}from"./ReferenceLine-CZvdMImP.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CLpVehjd.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CTW9FCWn.js";import"./index-BkCJFHPz.js";import"./index-C-yXQy62.js";import"./RechartsWrapper-z_y-i9Pw.js";import"./axisSelectors-DdUPMYju.js";import"./polarAxisSelectors-C4OGkbm_.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BJIVmE5T.js";import"./index-LpMmYhHB.js";import"./index-rV_ke-HA.js";import"./renderedTicksSlice-CsQ0kVd-.js";import"./index-BI3cGBnK.js";import"./fillDefinitions-B_honxpH.js";import"./CartesianChart-DTytTUQb.js";import"./chartDataContext-iBSGJXlN.js";import"./CategoricalChart-BljC2ufw.js";import"./CartesianAxis-D9iC_vBI.js";import"./Layer-BPXormFX.js";import"./Text-CSeuahba.js";import"./ZIndexLayer-CvItCfrE.js";import"./Label-NNVlpoJR.js";import"./types-h3-36z1l.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-Be68CDte.js";import"./Curve-B7MOpXYA.js";import"./step-CgVatbTV.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-BvzuNGgF.js";import"./dataEntryStyles-Drv34zzT.js";import"./ActivePoints-DGV42ruu.js";import"./Dot-CbRs47BR.js";import"./activeStyles-D9OlQ61l.js";import"./useAnimationId-D2UAMXXJ.js";import"./Symbols-AtdqkDXX.js";import"./symbol-BXoSTjhG.js";import"./ErrorBarContext-B_Jlz-d2.js";import"./SetGraphicalItem-DjtqkGQ0.js";import"./ActiveShapeUtils-76HuZeFc.js";import"./useEffectiveDataKey-BF4Mp5PQ.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
