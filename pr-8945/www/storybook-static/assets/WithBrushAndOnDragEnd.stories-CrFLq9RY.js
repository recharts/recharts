import{R as t}from"./iframe-BOgrKW5Q.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-N-oPoeNZ.js";import{B as p}from"./BarChart-HFm1ggVD.js";import{X as l}from"./XAxis-o6839kPS.js";import{Y as h}from"./YAxis-BzUeWmpd.js";import{B as x}from"./Brush-DWKQKT1v.js";import{B as c}from"./Bar-BmDEZZJO.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DVCZnWan.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CTktEFp1.js";import"./index-XSkX4Yj2.js";import"./index-DKx_APnN.js";import"./RechartsWrapper-CnSFajFd.js";import"./axisSelectors-BFmNbKJY.js";import"./viewport-BgZW9aeI.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-0ltH5LyG.js";import"./index-Cw9OG3lg.js";import"./renderedTicksSlice-BoqtLKAw.js";import"./index-C9EcvdRa.js";import"./fillDefinitions-DT1SChyW.js";import"./CartesianChart-CbboiLLj.js";import"./chartDataContext-bkxFiatM.js";import"./CategoricalChart-J0fhAPcX.js";import"./CartesianAxis-CqVCdZCJ.js";import"./tags-1ets24TJ.js";import"./Layer-BFpkFV5I.js";import"./Text-COKSbBC_.js";import"./ZIndexLayer-DCJsbedZ.js";import"./Label-ZOiKSlo9.js";import"./types-rP7hHPvr.js";import"./getTicks-Dfin1B7i.js";import"./zoomAnimationRegistry-DRGGD9rM.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-C3ahbrUu.js";import"./Rectangle-BPZPyJr1.js";import"./useAnimationId-CuI9Z06o.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DlEKdpbD.js";import"./tooltipContext-BtwNf4Lq.js";import"./ErrorBarContext-CZgyr63N.js";import"./activeRowSelectors-BaBNZsP6.js";import"./activeStyles-Dh7LcX-f.js";import"./SetGraphicalItem-B6Ri83-C.js";import"./getZIndexFromUnknown-DpgFoekF.js";import"./useEffectiveDataKey-BoBGmrY1.js";const ht={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},xt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
