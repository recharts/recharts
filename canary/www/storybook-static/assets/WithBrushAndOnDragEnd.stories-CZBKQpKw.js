import{R as t}from"./iframe-CU5nsyqM.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-DVnMkz-c.js";import{B as p}from"./BarChart-CQzeHXFy.js";import{X as l}from"./XAxis-DlPZbLMB.js";import{Y as h}from"./YAxis-BwRlA3XP.js";import{B as x}from"./Brush-KOP3zkcH.js";import{B as c}from"./Bar-CgtPvoX8.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DSKtdfZB.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CC_1QuUM.js";import"./index-DBxfR7aX.js";import"./index-CwCmMSmn.js";import"./RechartsWrapper-DW5rarFW.js";import"./axisSelectors-Ce6G_bZq.js";import"./viewport-CDyasren.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-O4O7-udP.js";import"./index-CoZKBeqo.js";import"./renderedTicksSlice-iWwIX_ZR.js";import"./index-Co59G4Mz.js";import"./fillDefinitions-DCFtuGHY.js";import"./CartesianChart-COTjKIJd.js";import"./chartDataContext-DaNwEthG.js";import"./CategoricalChart-mB9sbr8L.js";import"./CartesianAxis-B7giTbzL.js";import"./tags-1ets24TJ.js";import"./Layer-B9yQtoEO.js";import"./Text-BcgdaiiD.js";import"./ZIndexLayer-C0Wj8kPR.js";import"./Label-YoWZdKlv.js";import"./types-DJiHeotk.js";import"./getTicks-CbOlofoo.js";import"./zoomAnimationRegistry-CuWmjr8j.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-6XMucK_8.js";import"./Rectangle-C5ol-ydV.js";import"./useAnimationId-0eMnfK1g.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CMMb8lQa.js";import"./tooltipContext-HAyUbr8e.js";import"./ErrorBarContext-DXXe2sjU.js";import"./activeRowSelectors-DIOvpTwk.js";import"./activeStyles-CyQs7ON-.js";import"./SetGraphicalItem-hQrY0laX.js";import"./getZIndexFromUnknown-CPKXLa_V.js";import"./useEffectiveDataKey-wmMDT1ox.js";const ht={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},xt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
