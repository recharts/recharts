import{R as e}from"./iframe-CnhN_5Xg.js";import{R as i}from"./zIndexSlice-BsKkINyr.js";import{C as n}from"./ComposedChart-B5jj9cTf.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-C-XdWfH6.js";import{X as s}from"./XAxis-C-IcCnKd.js";import{Y as c}from"./YAxis-5934SOey.js";import{L as d}from"./Line-CTdi0X3y.js";import{R as g}from"./ReferenceLine-CR3oCoR9.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DWkWozCC.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-B31zEYFx.js";import"./index-BESi7sOk.js";import"./index-2mTxyYSm.js";import"./RechartsWrapper-xPu1lHPj.js";import"./axisSelectors-ButnN98w.js";import"./polarAxisSelectors-BRZWh1xf.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BQjZQXDD.js";import"./index-CiNjHGtd.js";import"./renderedTicksSlice-CuI8xRq-.js";import"./index-pYqBHdqJ.js";import"./fillDefinitions-4IrlDpVJ.js";import"./CartesianChart-DAT6WwVc.js";import"./chartDataContext-Brp59_M1.js";import"./CategoricalChart-DWYEOFVU.js";import"./CartesianAxis-De9k5y3C.js";import"./tags-1ets24TJ.js";import"./Layer-C7EuXWXQ.js";import"./Text-D-lYkozA.js";import"./ZIndexLayer-BYJMKNHu.js";import"./Label-DrGot7gW.js";import"./types-BKpH7ibE.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-CqZjmW-5.js";import"./Curve-DHqPinXs.js";import"./step-DYoO2tAu.js";import"./path-BBMZd4YL.js";import"./useAnimationId-3lcmebvr.js";import"./dataEntryStyles-CTkbgciJ.js";import"./ActivePoints-DEFsRJA1.js";import"./Dot-DAEtnOHq.js";import"./activeStyles-DTUC_KKJ.js";import"./Symbols-BIn4JGNQ.js";import"./symbol-BwO-c_fw.js";import"./ErrorBarContext-C9horUEP.js";import"./SetGraphicalItem-KPW2_YVO.js";import"./ActiveShapeUtils-C6-x9pdd.js";import"./useEffectiveDataKey-Cl1nu732.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
