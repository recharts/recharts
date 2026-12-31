import{R as t}from"./iframe-C-bNTJb_.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-B3QcMM-U.js";import{B as p}from"./BarChart-BW9el6iL.js";import{X as l}from"./XAxis-3PFYtnJX.js";import{Y as h}from"./YAxis-Bjyh0ZOb.js";import{B as x}from"./Brush-DS23U9ER.js";import{B as c}from"./Bar-Bio0-YoA.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-_JER9_WA.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BtzSQoGF.js";import"./index-B4EV1eBQ.js";import"./index-CWahilfr.js";import"./RechartsWrapper-ARHBHcMX.js";import"./axisSelectors-BJUo48UY.js";import"./viewport-BX7yO4v7.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DKi8ZzbQ.js";import"./index-Cu-DplkF.js";import"./renderedTicksSlice-DmfWLdwW.js";import"./index-DKfKR_mK.js";import"./fillDefinitions-C7OkfzwG.js";import"./CartesianChart-DPW9DtNS.js";import"./chartDataContext-BbRnKuSe.js";import"./CategoricalChart-2o0PlwT9.js";import"./CartesianAxis-Du9jsM01.js";import"./tags-1ets24TJ.js";import"./Layer-CmNsdTwn.js";import"./Text-Bhx6oVia.js";import"./ZIndexLayer-BjKTEZqH.js";import"./Label-CxyoatoI.js";import"./types-DleaUNwu.js";import"./getTicks-pAml5WF0.js";import"./zoomAnimationRegistry-BMjJaKYb.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Bd2V1Gwk.js";import"./Rectangle-37EAL-u5.js";import"./useAnimationId-DtzLRJfG.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BxMoRWqa.js";import"./tooltipContext-CixMLWFK.js";import"./ErrorBarContext-Bb-FduGV.js";import"./activeRowSelectors-CpUJ6Ter.js";import"./activeStyles-DjnkH62A.js";import"./SetGraphicalItem-BkD9NCQr.js";import"./getZIndexFromUnknown-Dw-9BAsy.js";import"./useEffectiveDataKey-LFJ4Q89H.js";const ht={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},xt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
