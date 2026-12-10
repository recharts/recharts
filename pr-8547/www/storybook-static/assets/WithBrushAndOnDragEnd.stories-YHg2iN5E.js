import{R as t}from"./iframe-y00kDQhc.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-CYA5x0sN.js";import{B as p}from"./BarChart-DhWgTs3n.js";import{X as l}from"./XAxis-BlBjDP4u.js";import{Y as h}from"./YAxis-Dd7PaRN1.js";import{B as x}from"./Brush-C1-2r6_0.js";import{B as c}from"./Bar-BtGm4-wr.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BjlQy1XI.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-7MKrN8JG.js";import"./index-CLJnXVk0.js";import"./index-44KXQ37c.js";import"./RechartsWrapper-emBI0-Ho.js";import"./axisSelectors-CEiXX9nu.js";import"./polarAxisSelectors-C0S7ag_k.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BMr-C4v6.js";import"./index-ksvaMRaO.js";import"./renderedTicksSlice-B4cWE4qW.js";import"./index-DUjLas4X.js";import"./fillDefinitions-DluJmX4f.js";import"./CartesianChart-BKY6vf8H.js";import"./chartDataContext-BpAWZtnS.js";import"./CategoricalChart-D5dWf_YO.js";import"./CartesianAxis-BfP3UKap.js";import"./tags-1ets24TJ.js";import"./Layer-KRqANZIK.js";import"./Text-CU0s-e6O.js";import"./ZIndexLayer-45X_ac1L.js";import"./Label-DLYkiHrj.js";import"./types-CWvpweis.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BHj8Ufr4.js";import"./Rectangle-QzMBafEc.js";import"./useAnimationId-dDnujlMZ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BjV6Dc4G.js";import"./tooltipContext-qqOiJqFa.js";import"./ErrorBarContext-LmfEA4gQ.js";import"./activeStyles-B2jrwwxL.js";import"./SetGraphicalItem-BZ2_5tTY.js";import"./getZIndexFromUnknown-8krYlel8.js";import"./useEffectiveDataKey-CeNj2Cs_.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
