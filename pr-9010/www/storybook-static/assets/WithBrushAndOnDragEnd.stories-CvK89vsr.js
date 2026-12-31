import{R as t}from"./iframe-DOFXBUHC.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-CRbPziY0.js";import{B as p}from"./BarChart-D_pHI4Hn.js";import{X as l}from"./XAxis-CMHs6tXJ.js";import{Y as h}from"./YAxis-BOYoBhsd.js";import{B as x}from"./Brush-DrqC1Oc1.js";import{B as c}from"./Bar-VZIWwa-r.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C6UvMeQz.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-C7KX7jYx.js";import"./index-BW89aQyO.js";import"./index-D5_-e1Oz.js";import"./RechartsWrapper-C3hf4TPu.js";import"./axisSelectors-Qg4Mp-0P.js";import"./viewport-DXhPeylc.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-Bj70pP2N.js";import"./index-BSg0n_5S.js";import"./renderedTicksSlice-0rA5DK-n.js";import"./index-BNjXr2vn.js";import"./fillDefinitions-DtBPar-K.js";import"./CartesianChart-C5_HzZiC.js";import"./chartDataContext-xqTdmFEK.js";import"./CategoricalChart-CTgFpcTU.js";import"./CartesianAxis-Bd6ttHxq.js";import"./tags-1ets24TJ.js";import"./Layer-CWz3nSCI.js";import"./Text-BwBxeqXo.js";import"./ZIndexLayer-DHoUqX5-.js";import"./Label-Baf5i-rt.js";import"./types-ByodU_vx.js";import"./getTicks-BC1GB_En.js";import"./zoomAnimationRegistry-C6rfwx3T.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getZIndexFromUnknown-CzinfsGM.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-B2aTvo1A.js";import"./Rectangle-DiIIumQ8.js";import"./useAnimationId-bDF2df1P.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-aK8Q3Fth.js";import"./tooltipContext-ClQeWs49.js";import"./ErrorBarContext-bU43SUoB.js";import"./activeRowSelectors-B5QydLa5.js";import"./activeStyles-DpOhk2Cj.js";import"./SetGraphicalItem-DC1lCmSE.js";import"./useEffectiveDataKey-pxhFCUx2.js";import"./combineBarPosition-BzxoJvl7.js";const xt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},ct=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,ct as __namedExportsOrder,xt as default};
