import{R as t}from"./iframe-SI6OK17z.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-C5vO6j7h.js";import{B as p}from"./BarChart-CKHtWhLy.js";import{X as l}from"./XAxis-CdUkcYh_.js";import{Y as h}from"./YAxis-B7AoDd9I.js";import{B as x}from"./Brush-MqYwpUq9.js";import{B as c}from"./Bar-Dy7mhU_T.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D8EImc53.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-bLurMUnR.js";import"./index-CiIRfRMm.js";import"./index-BPcUfEAH.js";import"./RechartsWrapper-DyLoLkfd.js";import"./axisSelectors-CIVBtSZt.js";import"./polarAxisSelectors-H3IMkFGw.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BQh87tu9.js";import"./index-B-4tcktX.js";import"./renderedTicksSlice-DBuKAXq9.js";import"./index-BeOmOFAh.js";import"./fillDefinitions-xqiiluf-.js";import"./CartesianChart-BWzL4vE_.js";import"./chartDataContext-D6zySURf.js";import"./CategoricalChart-BXfDzHRb.js";import"./CartesianAxis-DGXUXju5.js";import"./tags-1ets24TJ.js";import"./Layer-Gn-BqzN7.js";import"./Text-DUndA7Po.js";import"./ZIndexLayer-Mu3s3HEA.js";import"./Label-BSn6NbXE.js";import"./types-Dyn2Ojds.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BDr1e9Zn.js";import"./Rectangle-DOMOCFte.js";import"./useAnimationId-D_Ffhzqi.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BOGsmKiY.js";import"./tooltipContext-C7wv9pWP.js";import"./ErrorBarContext-C6YvrWrX.js";import"./activeStyles-Dyt8fYor.js";import"./SetGraphicalItem-Bba5jOSH.js";import"./getZIndexFromUnknown--zabZS3G.js";import"./useEffectiveDataKey-BgpsuqhJ.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
