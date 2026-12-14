import{R as t}from"./iframe-BAilciex.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-DagSSiT-.js";import{B as p}from"./BarChart-CYF256En.js";import{X as l}from"./XAxis-B9WkwPLf.js";import{Y as h}from"./YAxis-dELoDLNe.js";import{B as x}from"./Brush-7-pEMkq8.js";import{B as c}from"./Bar-BbBxQo4R.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-4_A0BeTs.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BbFboiwb.js";import"./index-BTpHZZHI.js";import"./index-rt_BXmUi.js";import"./RechartsWrapper-Ch2bY16d.js";import"./axisSelectors-BIMdhP6o.js";import"./polarAxisSelectors-BWVFm6Y9.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-rj494WGw.js";import"./index-2do9ICXy.js";import"./renderedTicksSlice-ZsSqWkMc.js";import"./index-B6N9NHmq.js";import"./fillDefinitions-GKwOxyJa.js";import"./CartesianChart-CnP5fDJA.js";import"./chartDataContext-BaZsxMlW.js";import"./CategoricalChart-DBX4V5HS.js";import"./CartesianAxis-BWU9TioS.js";import"./tags-1ets24TJ.js";import"./Layer-h2utceO2.js";import"./Text-BAL9Oa3Y.js";import"./ZIndexLayer-B31eQkBx.js";import"./Label-BRWGHm4N.js";import"./types-C_jzl5sl.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-C8M6KYbM.js";import"./Rectangle-D8REsg1a.js";import"./useAnimationId-u3kBmndQ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-TL72HLVZ.js";import"./tooltipContext-B5aPh9hF.js";import"./ErrorBarContext-Dmj3H5P6.js";import"./activeStyles-C2AfbbZK.js";import"./SetGraphicalItem-B3JqC3t7.js";import"./getZIndexFromUnknown-0U7jNlQk.js";import"./useEffectiveDataKey-Clr8vJ8w.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,st as __namedExportsOrder,mt as default};
