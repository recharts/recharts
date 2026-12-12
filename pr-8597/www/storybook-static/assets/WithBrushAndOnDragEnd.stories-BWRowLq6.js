import{R as t}from"./iframe-Coh2daSF.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-CTLgbOx6.js";import{B as p}from"./BarChart-DGLs3AfB.js";import{X as l}from"./XAxis-CKiMWaea.js";import{Y as h}from"./YAxis-Db2hBpla.js";import{B as x}from"./Brush-Bl4j3ov2.js";import{B as c}from"./Bar-Bqk2ao2_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CNkz4q-Q.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-B4f-Bf_D.js";import"./index-CaEEjYO8.js";import"./index-BU-uV1-i.js";import"./RechartsWrapper--R8UUSkf.js";import"./axisSelectors-CcSSoEnm.js";import"./polarAxisSelectors-C-PPvHM4.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-ChPDgilY.js";import"./index-D5ZLIUCc.js";import"./renderedTicksSlice-DB3aPB9s.js";import"./index-BE1XMJXq.js";import"./fillDefinitions-B4BnHVAu.js";import"./CartesianChart-_9LUC2wB.js";import"./chartDataContext-X4s7SDTi.js";import"./CategoricalChart-C04tMoOL.js";import"./CartesianAxis-B1L2lcsS.js";import"./tags-1ets24TJ.js";import"./Layer-BbW8LBgd.js";import"./Text-C6Yz5blP.js";import"./ZIndexLayer-J7jvdPQ_.js";import"./Label-CYnOQcQw.js";import"./types-C0CyjA0L.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-B_JgB1d8.js";import"./Rectangle-D1WeFwrM.js";import"./useAnimationId-B3rBQwEv.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-j5a4dvfO.js";import"./tooltipContext-K-GDe6aC.js";import"./ErrorBarContext-Obldb5fG.js";import"./activeStyles-PRuRk4Ir.js";import"./SetGraphicalItem-k9H-cwHX.js";import"./getZIndexFromUnknown-L-IzZSJ2.js";import"./useEffectiveDataKey-BgEBuEvt.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
