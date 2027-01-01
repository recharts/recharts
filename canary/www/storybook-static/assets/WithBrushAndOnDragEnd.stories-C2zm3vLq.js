import{R as t}from"./iframe-CAXHLAnR.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-MJi458UF.js";import{B as p}from"./BarChart-BpWNRaJU.js";import{X as l}from"./XAxis-DzR4dUHn.js";import{Y as h}from"./YAxis-BOgN42CP.js";import{B as x}from"./Brush-BjtxeEdD.js";import{B as c}from"./Bar-rNTlT4U5.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CeeDkjTw.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DhGvsB6V.js";import"./index-BavGT3tO.js";import"./index-CzklEebF.js";import"./RechartsWrapper-C9WTjUsq.js";import"./axisSelectors-DCSXtLVW.js";import"./viewport-Brz1_Wtm.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DTB358v6.js";import"./index-Vwc1S0ww.js";import"./renderedTicksSlice-2x1vLsg8.js";import"./index-b9AlV5AV.js";import"./fillDefinitions-CdA5GSSD.js";import"./CartesianChart-BpPt5egd.js";import"./chartDataContext-CJQO9LKg.js";import"./CategoricalChart-CC0x8QhB.js";import"./CartesianAxis-DNQHELfX.js";import"./tags-1ets24TJ.js";import"./Layer-C2pGoH1E.js";import"./Text-C2IaCBDk.js";import"./ZIndexLayer-DLGez4wj.js";import"./Label-OIR7H3cA.js";import"./types-IXvhTxbk.js";import"./getTicks-Di59i6-O.js";import"./zoomAnimationRegistry-CeJPIjrG.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getZIndexFromUnknown-Dsf_tUec.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BFNkFS5z.js";import"./Rectangle-DhhHGiLD.js";import"./useAnimationId-CTKUVdI3.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BvV1ywGn.js";import"./tooltipContext-DEbd6kBA.js";import"./ErrorBarContext-DKoOGZ91.js";import"./activeRowSelectors-D6swYAxy.js";import"./activeStyles-C_XZtyyM.js";import"./SetGraphicalItem-D9UKuU_A.js";import"./useEffectiveDataKey-DYBicL4V.js";import"./combineBarPosition-CzK055Go.js";const xt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},ct=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
