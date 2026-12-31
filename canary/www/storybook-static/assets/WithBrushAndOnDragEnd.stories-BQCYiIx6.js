import{R as t}from"./iframe-CVQ9eNqF.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-DSqj9G_1.js";import{B as p}from"./BarChart-BXUE5Zfv.js";import{X as l}from"./XAxis-BrFzHzDZ.js";import{Y as h}from"./YAxis-BkrkIosi.js";import{B as x}from"./Brush-D7xF35QF.js";import{B as c}from"./Bar-BC7NNH14.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-m0dFQ-Jg.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-D4P5sVck.js";import"./index-u_FAiMHJ.js";import"./index-CVRp6iGI.js";import"./RechartsWrapper-Kw_HxguG.js";import"./axisSelectors-DEShhqrd.js";import"./viewport-CLAz-p7X.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DejrbJZI.js";import"./index-Cgz4q_KN.js";import"./renderedTicksSlice-B9uP2AGR.js";import"./index--WlNkyyn.js";import"./fillDefinitions-DHAcs43A.js";import"./CartesianChart-CBH5RD6w.js";import"./chartDataContext-apoSiHOY.js";import"./CategoricalChart-bksRM-dT.js";import"./CartesianAxis-Bp1iOHkL.js";import"./tags-1ets24TJ.js";import"./Layer-DRGGMU5M.js";import"./Text-Dj-idpOS.js";import"./ZIndexLayer-BpXyru2J.js";import"./Label-Y_aN1eMW.js";import"./types-CjJoEMRK.js";import"./getTicks-Cqf3jOJA.js";import"./zoomAnimationRegistry-kln_kgbv.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-C65CH74q.js";import"./Rectangle-Dr7N6QRR.js";import"./useAnimationId-EJzR5yif.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CS6tiI2R.js";import"./tooltipContext-CHNNgtDb.js";import"./ErrorBarContext-gUc8tj5N.js";import"./activeRowSelectors-DB15qMqy.js";import"./activeStyles-D3znnRTx.js";import"./SetGraphicalItem-DG-TPVMb.js";import"./getZIndexFromUnknown-Ba6uRXnI.js";import"./useEffectiveDataKey-C9nsfAbf.js";const ht={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},xt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
