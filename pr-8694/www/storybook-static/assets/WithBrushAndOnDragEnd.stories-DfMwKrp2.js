import{R as t}from"./iframe-D5Xr33AB.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-C23qqkJF.js";import{B as p}from"./BarChart-BnCNox3y.js";import{X as l}from"./XAxis-w9jTGMzC.js";import{Y as h}from"./YAxis-CeeKodZS.js";import{B as x}from"./Brush-BLTDeH4c.js";import{B as c}from"./Bar-CpjEiSiJ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-qgS4s7qC.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-aMuwYEcr.js";import"./index-51tLNLJi.js";import"./index-Dv5-urMY.js";import"./RechartsWrapper-CG5Gdu3N.js";import"./axisSelectors-DI1Vmp99.js";import"./polarAxisSelectors-BoLn90oE.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DbIyYOR2.js";import"./index-DvxtR3sU.js";import"./renderedTicksSlice-DbpONdo6.js";import"./index-rpcnA_GR.js";import"./fillDefinitions-hFWucCTx.js";import"./CartesianChart-CS8HNAqv.js";import"./chartDataContext-BI-Kfxc3.js";import"./CategoricalChart-kmiFSmQm.js";import"./CartesianAxis-DEr48Rrt.js";import"./tags-1ets24TJ.js";import"./Layer-BINpexgP.js";import"./Text-BU7fSMOR.js";import"./ZIndexLayer-DOb4iFUm.js";import"./Label-B9ejAx1F.js";import"./types-Bd3x6ln9.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CPE4VmFD.js";import"./Rectangle-CGyS2ZyV.js";import"./useAnimationId-DhontOU2.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DCzRx26c.js";import"./tooltipContext-CbO0x_rC.js";import"./ErrorBarContext-m5WHk6BI.js";import"./activeStyles-DOg70f_t.js";import"./SetGraphicalItem-DFifARCd.js";import"./getZIndexFromUnknown-DajIyKOQ.js";import"./useEffectiveDataKey-1rXZhOZX.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
