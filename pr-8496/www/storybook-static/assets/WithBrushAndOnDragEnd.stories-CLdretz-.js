import{R as t}from"./iframe-CNrhsO2T.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-D9alHz-i.js";import{B as p}from"./BarChart-CSIXqFcC.js";import{X as l}from"./XAxis-C7_mXuC0.js";import{Y as h}from"./YAxis-DP4ta60F.js";import{B as x}from"./Brush-fKWzMZmE.js";import{B as c}from"./Bar-C-zXomxD.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DkRACRiV.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-jqwNFPNw.js";import"./index-Sp6KAnsm.js";import"./index-EG9LbxHx.js";import"./RechartsWrapper-ClkWiEmB.js";import"./axisSelectors-DI4eA2Ot.js";import"./polarAxisSelectors-B12R_Uc-.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CntMDjt9.js";import"./index-D0rytVzf.js";import"./index-CNzijC94.js";import"./renderedTicksSlice-DvRmAOkW.js";import"./index-Dbp3ZrDh.js";import"./fillDefinitions-_XIEt2CN.js";import"./CartesianChart-itH3bahS.js";import"./chartDataContext-C41Uu4Kb.js";import"./CategoricalChart-DdKjBIHk.js";import"./CartesianAxis-BvOVUgw2.js";import"./Layer-CsoxoaJs.js";import"./Text-DlGwU-br.js";import"./ZIndexLayer-BFXI4C0l.js";import"./Label-BSEreKQU.js";import"./types-DMhm0X2H.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-jm3RV3pE.js";import"./Rectangle-DVv2kRDe.js";import"./useAnimationId-CcY7vPNp.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CThu-h82.js";import"./tooltipContext-vizN6ikz.js";import"./ErrorBarContext-D-dxmawj.js";import"./activeStyles-Bp-h9qPG.js";import"./SetGraphicalItem-BFHC0F5T.js";import"./getZIndexFromUnknown-GstQrNpR.js";import"./useEffectiveDataKey-9xHBCpMc.js";import"./useZoomAwareAnimation-DE6jPKHF.js";import"./omit-DGjDixkW.js";import"./isArguments-D_mRQkS-.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,lt as __namedExportsOrder,pt as default};
