import{R as t}from"./iframe-BN7wD5hs.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-D4dA3IXZ.js";import{B as p}from"./BarChart-C1bp9b2P.js";import{X as l}from"./XAxis-BS3UX64C.js";import{Y as h}from"./YAxis-BeMuw8Od.js";import{B as x}from"./Brush-DFa4Knmd.js";import{B as c}from"./Bar-CcBAy6_k.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dt6X-qd0.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DFVCzRxb.js";import"./index-CmkkOedA.js";import"./index-CjxCcM-W.js";import"./RechartsWrapper-C1g9ocGv.js";import"./axisSelectors-BeeOIKqV.js";import"./viewport-C8EEdr0i.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-C8Lq5t3i.js";import"./index-DNBQX9N7.js";import"./renderedTicksSlice-BlTliyMa.js";import"./index-Uc7XPhJa.js";import"./fillDefinitions-Tku9J-tY.js";import"./CartesianChart-BvJ8LFnC.js";import"./chartDataContext-1SZEkFBQ.js";import"./CategoricalChart-DdepnSNy.js";import"./CartesianAxis-BHZkA_7C.js";import"./tags-1ets24TJ.js";import"./Layer-DtgHBlqx.js";import"./Text-D9rCtmBd.js";import"./ZIndexLayer-DOh4SXN8.js";import"./Label-DrudBilM.js";import"./types-sauSDw9q.js";import"./getTicks-Dmtt47Fw.js";import"./zoomAnimationRegistry-2H-nTYD-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BKwjkqCe.js";import"./Rectangle-BBxsxqTn.js";import"./useAnimationId-BmQCDZJP.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-gxBRvWjD.js";import"./tooltipContext-B3AT2mZh.js";import"./ErrorBarContext-BjElu6Ur.js";import"./activeRowSelectors-CH2RyQMx.js";import"./activeStyles-FSHZC1UF.js";import"./SetGraphicalItem-BH2-ZyWu.js";import"./getZIndexFromUnknown-PhW7ho3d.js";import"./useEffectiveDataKey-C_8svSzN.js";const ht={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},xt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
