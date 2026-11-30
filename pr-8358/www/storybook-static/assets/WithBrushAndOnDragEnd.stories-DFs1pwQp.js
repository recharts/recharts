import{R as t}from"./iframe-DNdzrKhj.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-CNA4Gl1E.js";import{B as p}from"./BarChart-p5grTXpg.js";import{X as l}from"./XAxis-C6LV7B6p.js";import{Y as h}from"./YAxis-hYjckEXQ.js";import{B as x}from"./Brush-CrhvRAsH.js";import{B as c}from"./Bar-CcVZDoOR.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-ZBCpq4pS.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-CccEhPY9.js";import"./index-CtmSW5oF.js";import"./index-Dl4SQqYe.js";import"./RechartsWrapper-DPwkkq3y.js";import"./axisSelectors-CPFKrqYT.js";import"./polarAxisSelectors-yECe7OPR.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DJ6oKgXZ.js";import"./index-Bi7ONOiL.js";import"./index-u37dUSfL.js";import"./renderedTicksSlice-DBDvl52h.js";import"./index-m3GXB2ul.js";import"./fillDefinitions-Bn21y1w3.js";import"./CartesianChart-Cvnw6_Vf.js";import"./chartDataContext-DWQWeNzh.js";import"./CategoricalChart-ocXCtci7.js";import"./CartesianAxis-B5qa9Wyb.js";import"./Layer-ByTosTyH.js";import"./Text-DJP2phQE.js";import"./ZIndexLayer-Bbmz5G9-.js";import"./Label-DuS4YMnA.js";import"./types-BMsdP9lx.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./dataEntryStyles-CaNaJw-k.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-B4RLCDas.js";import"./useAnimationId-5T8XxMA-.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DQTSFVxb.js";import"./tooltipContext-BjlRooyA.js";import"./ErrorBarContext-x4651Olv.js";import"./activeStyles-7CchiulH.js";import"./SetGraphicalItem-C1Tm2U8t.js";import"./getZIndexFromUnknown-CxZ0mCHI.js";import"./useEffectiveDataKey-BldcjAv0.js";import"./omit-DRBAfTvV.js";import"./isArguments-yB-y1yaH.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => {
    const [dragIndexes, setDragIndexes] = React.useState<BrushStartEndIndex>({
      startIndex: 0,
      endIndex: dateWithValueData.length - 1
    });
    return (
      // Calc compensates for the text above the chart
      <div style={{
        width: '100%',
        height: 'calc(100% - 84px)'
      }}>
        <div>
          Start index:
          {dragIndexes.startIndex}
        </div>
        <div>
          End index:
          {dragIndexes.endIndex}
        </div>
        <ResponsiveContainer>
          <BarChart data={dateWithValueData}>
            <XAxis dataKey="value" />
            <YAxis />
            <Brush dataKey="name" height={30} onDragEnd={indexes => {
              setDragIndexes(indexes as BrushStartEndIndex);
            }} />
            <Bar dataKey="value" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,lt as __namedExportsOrder,pt as default};
