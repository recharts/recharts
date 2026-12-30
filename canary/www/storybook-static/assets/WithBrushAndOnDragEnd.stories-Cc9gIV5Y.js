import{R as t}from"./iframe-FppEV80T.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-4ODhhyqZ.js";import{B as p}from"./BarChart-CEc9ejBp.js";import{X as l}from"./XAxis-BlkSF5cB.js";import{Y as h}from"./YAxis-4-UfZbzR.js";import{B as x}from"./Brush-Ch5YRuvo.js";import{B as c}from"./Bar-Cre0dQ2a.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CHqAPZW0.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DV7o1pMv.js";import"./index-k-VVBh8x.js";import"./index-C5mFD7Tz.js";import"./RechartsWrapper-BobSd1TD.js";import"./axisSelectors-BWQtFpeL.js";import"./viewport-B4aPPLXN.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-D1WhwLM0.js";import"./index-DLGoMHb1.js";import"./renderedTicksSlice--2WoD8On.js";import"./index-Dsx25XuI.js";import"./fillDefinitions-CHAbJleQ.js";import"./CartesianChart-OoZ4rzEB.js";import"./chartDataContext-DdpnJkT-.js";import"./CategoricalChart-DlNeZrN1.js";import"./CartesianAxis-VCXyr154.js";import"./tags-1ets24TJ.js";import"./Layer-DbycnmHj.js";import"./Text-CajZn3J_.js";import"./ZIndexLayer-CUOyFvzE.js";import"./Label-Dslnqrll.js";import"./types-DckNDSfl.js";import"./getTicks-B6locHyC.js";import"./zoomAnimationRegistry-Dd7GPkaX.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CV1fx7B5.js";import"./Rectangle-Ck2pfeeb.js";import"./useAnimationId-BWlOWJPD.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BN48Q5bY.js";import"./tooltipContext-_2Dtqtpd.js";import"./ErrorBarContext-zlGVc4JM.js";import"./activeRowSelectors-DZ4csCSM.js";import"./activeStyles-D35ap-91.js";import"./SetGraphicalItem-0YXqP8N0.js";import"./getZIndexFromUnknown-DzSZtsOj.js";import"./useEffectiveDataKey-CY-0So-4.js";const ht={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},xt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
