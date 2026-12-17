import{R as t}from"./iframe-DkI7AxNy.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-DUtlLSVy.js";import{B as p}from"./BarChart-CEjzngiw.js";import{X as l}from"./XAxis-BlTj3qSe.js";import{Y as h}from"./YAxis-BXXKGDnw.js";import{B as x}from"./Brush-bfLa8HTu.js";import{B as c}from"./Bar-C3YsIZ2t.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BX2N-6Zm.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DBkhur-z.js";import"./index-UfLQ117P.js";import"./index-DrjVzL2x.js";import"./RechartsWrapper-D9QFgefz.js";import"./axisSelectors-D6-pPTzY.js";import"./polarAxisSelectors-CxLr9SDH.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-8NhOQnT4.js";import"./index-D9UxV_BF.js";import"./renderedTicksSlice-BdDC14xT.js";import"./index-BseWBipC.js";import"./fillDefinitions-C9pU1Ni0.js";import"./CartesianChart-UEMa6PK6.js";import"./chartDataContext-DzlxxKTE.js";import"./CategoricalChart-CK2lmkR9.js";import"./CartesianAxis-CHB0FcVj.js";import"./tags-1ets24TJ.js";import"./Layer-BRuLR50D.js";import"./Text-CVlsF6Eh.js";import"./ZIndexLayer-Bq3ZtFY7.js";import"./Label-B_0P_Bzf.js";import"./types-B2gkiDU1.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CIsaa1Ed.js";import"./Rectangle-B-YNDrZo.js";import"./useAnimationId-BezCjxqk.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DzmPcg37.js";import"./tooltipContext-DVQswqbQ.js";import"./ErrorBarContext-D7YkL8in.js";import"./activeStyles-DxQuOQvy.js";import"./SetGraphicalItem-Cko4JjLQ.js";import"./getZIndexFromUnknown-BNqdbttp.js";import"./useEffectiveDataKey-BMnCc46X.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
