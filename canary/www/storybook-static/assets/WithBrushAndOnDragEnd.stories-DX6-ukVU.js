import{R as t}from"./iframe-BaRx6ZwK.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-BN87_-2t.js";import{B as p}from"./BarChart-DE5ivpgj.js";import{X as l}from"./XAxis-mI0sj2og.js";import{Y as h}from"./YAxis-ZMR7EMsE.js";import{B as x}from"./Brush-Dc0AaPTY.js";import{B as c}from"./Bar-BRNkLSGs.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-qm-ezMFS.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-RrZdwRSy.js";import"./index-CunurLVZ.js";import"./index-BLn5Si7Y.js";import"./RechartsWrapper-D_TIVfdx.js";import"./axisSelectors-DyIylT0q.js";import"./viewport-CJ9WkdAr.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BDZzFUFe.js";import"./index-xzMTSm_G.js";import"./renderedTicksSlice-DxvTxaw4.js";import"./index-Bfupvw30.js";import"./fillDefinitions-BzufqRlG.js";import"./CartesianChart-c-uAMO8E.js";import"./chartDataContext-DZq14Ug2.js";import"./CategoricalChart-DN5jUtqv.js";import"./CartesianAxis-Dlb6eFeH.js";import"./tags-1ets24TJ.js";import"./Layer-bSMHThbB.js";import"./Text-DcEbS7pH.js";import"./ZIndexLayer-Byk6c16N.js";import"./Label-dNitBKq2.js";import"./types-BnsDMhmR.js";import"./getTicks-Bn41qLfT.js";import"./zoomAnimationRegistry-DsOlRBPG.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BFN6GuGX.js";import"./Rectangle-B3i4Y1I9.js";import"./useAnimationId-DIS18GUB.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BHVC7TUR.js";import"./tooltipContext-CeqFnX09.js";import"./ErrorBarContext-Cja4CLCq.js";import"./activeRowSelectors-D9cAnaaS.js";import"./activeStyles-DFN_lzsr.js";import"./SetGraphicalItem-wfbPTRER.js";import"./getZIndexFromUnknown-CD-4HeXi.js";import"./useEffectiveDataKey-CyObeTNQ.js";const ht={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},xt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
