import{R as t}from"./iframe-BCSeGXH-.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-BsLI28d2.js";import{B as p}from"./BarChart-DUt6QpeA.js";import{X as l}from"./XAxis-BAc2fKcs.js";import{Y as h}from"./YAxis-DMNZBjkB.js";import{B as x}from"./Brush-BZpXmDEr.js";import{B as c}from"./Bar-tQXzUc_P.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C1FTWPv8.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DRCgzMSh.js";import"./index-nJpALAPJ.js";import"./index-CN-7q8K-.js";import"./RechartsWrapper-BzNRmi5s.js";import"./axisSelectors-BLLpQPwB.js";import"./polarAxisSelectors-CuuXhQkS.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Bo5YB0HF.js";import"./index-B4pkJZky.js";import"./renderedTicksSlice-BWZ5D3nw.js";import"./index-CsXjfxL8.js";import"./fillDefinitions-EzdXQGaD.js";import"./CartesianChart-CLuV8LN2.js";import"./chartDataContext-BxajOORo.js";import"./CategoricalChart-DVAFXxZT.js";import"./CartesianAxis-QvGKuGSv.js";import"./tags-1ets24TJ.js";import"./Layer-DSQHAp76.js";import"./Text-CAa9_-mN.js";import"./ZIndexLayer-BvtYzSGt.js";import"./Label-BVkLvt1k.js";import"./types-BhYsPHJf.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BMQy8YoN.js";import"./Rectangle-MMclDQU8.js";import"./useAnimationId-D6ntiiDx.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-B1ky8bse.js";import"./tooltipContext-DBGEnNcO.js";import"./ErrorBarContext-lZafSI9S.js";import"./activeStyles-YJNcFyvu.js";import"./SetGraphicalItem-s-qMPmtE.js";import"./getZIndexFromUnknown-CWAtDMGg.js";import"./useEffectiveDataKey-DoImFCMH.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
