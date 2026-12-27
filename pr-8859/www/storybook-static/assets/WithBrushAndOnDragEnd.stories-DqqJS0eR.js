import{R as t}from"./iframe-ByZRKe2t.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-BI763qeY.js";import{B as p}from"./BarChart-B-kBSGCL.js";import{X as l}from"./XAxis-ia2Vx7qP.js";import{Y as h}from"./YAxis-ClKdpPPX.js";import{B as x}from"./Brush-BTaRU6CI.js";import{B as c}from"./Bar-B6hlBs3L.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DzJe5H0G.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BonSsmvG.js";import"./index-CVpX0tUM.js";import"./index-DnUNRZTF.js";import"./RechartsWrapper-C_LVT2Dw.js";import"./axisSelectors-_X81CmoR.js";import"./viewport-ZEgbgYoS.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CvQmq-62.js";import"./index-DMqk9Ude.js";import"./renderedTicksSlice-BlRDP4sW.js";import"./index-CtKVFtXY.js";import"./fillDefinitions-PBnQ_QdS.js";import"./CartesianChart-CuWjXuhH.js";import"./chartDataContext-Cu69_zy9.js";import"./CategoricalChart-DO7Anvfd.js";import"./CartesianAxis-5zfA59SD.js";import"./tags-1ets24TJ.js";import"./Layer-BvF49DIU.js";import"./Text-BZRbid5O.js";import"./ZIndexLayer-Cr1cPCjx.js";import"./Label-slJTpkZW.js";import"./types-KOVht2dx.js";import"./getTicks-Dp7ydBjM.js";import"./zoomAnimationRegistry-Jfqeb_9O.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-pDBEJZNW.js";import"./Rectangle-QQQE_Mjy.js";import"./useAnimationId-U8vWybuk.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DCDWshdd.js";import"./tooltipContext-C35xLA1j.js";import"./ErrorBarContext-DTHdi8rn.js";import"./activeRowSelectors-33qTZBq4.js";import"./activeStyles-CxywsuGm.js";import"./SetGraphicalItem-DAZGnv-c.js";import"./getZIndexFromUnknown-DvnZLcnL.js";import"./useEffectiveDataKey-BC966VES.js";const ht={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},xt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
