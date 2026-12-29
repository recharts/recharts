import{R as t}from"./iframe-CE30wJkH.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-CuoRFupd.js";import{B as p}from"./BarChart-BCZ0ueRD.js";import{X as l}from"./XAxis-BStF43uH.js";import{Y as h}from"./YAxis-yheFwncj.js";import{B as x}from"./Brush-CJDXwxVX.js";import{B as c}from"./Bar-DUReDQcW.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-qTH-B0FL.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-B2dMqkwe.js";import"./index-np7ec9ju.js";import"./index-B73d7Wj-.js";import"./RechartsWrapper-Y5_v8o-6.js";import"./axisSelectors-Cx7lOYIG.js";import"./viewport-DQWU9V8a.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DLGM_gSZ.js";import"./index--Yj5DNTS.js";import"./renderedTicksSlice-BWWWEA0b.js";import"./index-DandOPiY.js";import"./fillDefinitions-DlaXsMHM.js";import"./CartesianChart-DzY6zlLF.js";import"./chartDataContext-XJoGnfiO.js";import"./CategoricalChart-DfTtwx5j.js";import"./CartesianAxis-sSt89M5M.js";import"./tags-1ets24TJ.js";import"./Layer-BhrmgyQm.js";import"./Text-hbQ1VhZ5.js";import"./ZIndexLayer-PUvnz1eC.js";import"./Label-Dluf6l4j.js";import"./types-cMXtuxtn.js";import"./getTicks-BfTHXF8L.js";import"./zoomAnimationRegistry-DmndC3QA.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-C0yoUv24.js";import"./Rectangle-CetDW_1Z.js";import"./useAnimationId-lZQrHqcO.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BIv2KQd5.js";import"./tooltipContext-D7V8lf8i.js";import"./ErrorBarContext-B6hxXpUJ.js";import"./activeRowSelectors-BMsfQwEA.js";import"./activeStyles-D8o_A5o8.js";import"./SetGraphicalItem-Ds5jCRUz.js";import"./getZIndexFromUnknown-B4_DMpv5.js";import"./useEffectiveDataKey-BP8LuezO.js";const ht={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},xt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
