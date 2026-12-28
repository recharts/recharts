import{R as t}from"./iframe-B1LV-w8m.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-B0OGSED5.js";import{B as p}from"./BarChart-_y-8hZa0.js";import{X as l}from"./XAxis-CqEQQz8u.js";import{Y as h}from"./YAxis-ihEpXTQA.js";import{B as x}from"./Brush-CBm5JPKk.js";import{B as c}from"./Bar-Dh3HoaUt.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-O1k858VD.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Dyp2h4E9.js";import"./index-B1bO65t-.js";import"./index-XJMeoYGw.js";import"./RechartsWrapper-MU3OELFR.js";import"./axisSelectors-ckwnIhlc.js";import"./viewport-BqXyO_Og.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-Bj-WiXNO.js";import"./index-CSwkdj7o.js";import"./renderedTicksSlice-DAkR2L8m.js";import"./index-Dva1maGe.js";import"./fillDefinitions-CgXazH7Q.js";import"./CartesianChart-QesYBiFH.js";import"./chartDataContext-B6sCqTpq.js";import"./CategoricalChart-B8grTnwz.js";import"./CartesianAxis-FyLOsSu-.js";import"./tags-1ets24TJ.js";import"./Layer-B-k_7z2h.js";import"./Text-DodJ1nAo.js";import"./ZIndexLayer-BUDMFh6x.js";import"./Label-d0XuY6xD.js";import"./types-DTyln5u5.js";import"./getTicks-DC-myTE2.js";import"./zoomAnimationRegistry-CLdVDVb2.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CrEFguW3.js";import"./Rectangle-D4XsXd0l.js";import"./useAnimationId-RMq_t0rB.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DRUkJBKY.js";import"./tooltipContext-DyoyJSvM.js";import"./ErrorBarContext-DUnkHygN.js";import"./activeRowSelectors-BbbZTFWY.js";import"./activeStyles-BpemluXj.js";import"./SetGraphicalItem-B-S5dX3Q.js";import"./getZIndexFromUnknown-KQrJHDPO.js";import"./useEffectiveDataKey-DKeyEawm.js";const ht={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},xt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
