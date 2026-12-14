import{R as t}from"./iframe-BWdtJbf0.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-B7Uh_EIc.js";import{B as p}from"./BarChart-soapXhfi.js";import{X as l}from"./XAxis-BtWUisAL.js";import{Y as h}from"./YAxis-CIS-qWGH.js";import{B as x}from"./Brush-JBToKc9E.js";import{B as c}from"./Bar-Bx55a6LM.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DwTns6YD.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-sjOeN9is.js";import"./index-DYXoLPHN.js";import"./index-B66D_5or.js";import"./RechartsWrapper-cwasEPMt.js";import"./axisSelectors-uhIQ_39r.js";import"./polarAxisSelectors-IybXEZQC.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-B09jsPts.js";import"./index-BMNF2pWm.js";import"./renderedTicksSlice-Duypr1AS.js";import"./index-D2pEAzhN.js";import"./fillDefinitions-Cr71Dm32.js";import"./CartesianChart-DrLeWgue.js";import"./chartDataContext-N4UxNLTm.js";import"./CategoricalChart-Zx9hFTAE.js";import"./CartesianAxis-BeFn1Grq.js";import"./tags-1ets24TJ.js";import"./Layer-C1t-S7A0.js";import"./Text-CKDLHote.js";import"./ZIndexLayer-vVjd5Ptq.js";import"./Label-CjdgoBcW.js";import"./types-wog1L1fg.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CHxcndBe.js";import"./Rectangle-CyiTewCK.js";import"./useAnimationId-BvZfdk81.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CFTyBRgx.js";import"./tooltipContext-C8ElSGDs.js";import"./ErrorBarContext-BcUJrbT2.js";import"./activeStyles-D_og-WYr.js";import"./SetGraphicalItem-CmKBPneD.js";import"./getZIndexFromUnknown-Bza36BkP.js";import"./useEffectiveDataKey-Dypqm_ZX.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
