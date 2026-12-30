import{R as t}from"./iframe-JM72F1Sa.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-B9GomPeq.js";import{B as p}from"./BarChart-LAeB1rLQ.js";import{X as l}from"./XAxis-CJlrnCfv.js";import{Y as h}from"./YAxis-E9cMDzmW.js";import{B as x}from"./Brush-EBlo8z-_.js";import{B as c}from"./Bar-B-7MYT-c.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DLkgwWUp.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CyNCZEXq.js";import"./index-DpywHXEf.js";import"./index-BXSvCEQ0.js";import"./RechartsWrapper-BoH10ey3.js";import"./axisSelectors-BruZzWIN.js";import"./viewport-DhOfJVBU.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-Bbp20cez.js";import"./index-DjHkISQa.js";import"./renderedTicksSlice-oayBxs1M.js";import"./index-D5xuqwQA.js";import"./fillDefinitions-Dyvj0SXi.js";import"./CartesianChart-COuM1E7f.js";import"./chartDataContext-CZcPGBe6.js";import"./CategoricalChart-BPAtCmB_.js";import"./CartesianAxis-DS4gOFSz.js";import"./tags-1ets24TJ.js";import"./Layer-BSz83lEY.js";import"./Text-B2IPzFVf.js";import"./ZIndexLayer-DyZBrmW-.js";import"./Label-Dz5CpRWf.js";import"./types-BleA0igh.js";import"./getTicks-JOIZ3cNE.js";import"./zoomAnimationRegistry-Quynuvzz.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DFqv3yfa.js";import"./Rectangle-Ccnhz6G8.js";import"./useAnimationId-CpEyv01l.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DuFMB3Ch.js";import"./tooltipContext-BcE4Cimv.js";import"./ErrorBarContext-hT3hp6yE.js";import"./activeRowSelectors-DvqaHZPA.js";import"./activeStyles-B77PHig1.js";import"./SetGraphicalItem-Cl7-hTzy.js";import"./getZIndexFromUnknown-8Xwn62K2.js";import"./useEffectiveDataKey-BySj-hrB.js";const ht={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},xt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,xt as __namedExportsOrder,ht as default};
