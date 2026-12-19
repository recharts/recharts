import{R as t}from"./iframe-CmdtfSxF.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-B7nHmp7F.js";import{B as p}from"./BarChart-KfkQxcuf.js";import{X as l}from"./XAxis-CrexkxJF.js";import{Y as h}from"./YAxis-CDmAXNsM.js";import{B as x}from"./Brush-BnamC5Mi.js";import{B as c}from"./Bar-C6m_jjtR.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CbVLJ7KW.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BMxSG3Ts.js";import"./index-BTuufi2k.js";import"./index-CjZI12ez.js";import"./RechartsWrapper-uIybAb9_.js";import"./axisSelectors-BGnrHXj8.js";import"./polarAxisSelectors-BizYIE1U.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-QAii66GR.js";import"./index-yLyu8Mwj.js";import"./renderedTicksSlice-et7gj3Ru.js";import"./index-iXW-eopO.js";import"./fillDefinitions-DLm6Myd-.js";import"./CartesianChart-BkCZBlbt.js";import"./chartDataContext-BB7Y6Hc5.js";import"./CategoricalChart-BGgzeeeF.js";import"./CartesianAxis-D1ffiz9_.js";import"./tags-1ets24TJ.js";import"./Layer-hm_j8yyZ.js";import"./Text-BSHjffKa.js";import"./ZIndexLayer-D3G_kSRO.js";import"./Label-C46cvg88.js";import"./types-DcX7e7d_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BNB4xCN7.js";import"./Rectangle-DiyyIKK7.js";import"./useAnimationId-BIcXngWo.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BJAdjzYj.js";import"./tooltipContext-wvIFaE2N.js";import"./ErrorBarContext-CCR3CXjG.js";import"./activeStyles-BBG0u_JV.js";import"./SetGraphicalItem-Mvv1sWG6.js";import"./getZIndexFromUnknown-xC0ssQkQ.js";import"./useEffectiveDataKey-BjnRQnnF.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
