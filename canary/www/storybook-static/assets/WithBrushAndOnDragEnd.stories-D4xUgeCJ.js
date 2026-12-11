import{R as t}from"./iframe-DCqZv1mD.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-BPWzJXJX.js";import{B as p}from"./BarChart-BdqcKRSQ.js";import{X as l}from"./XAxis-D1dDev4d.js";import{Y as h}from"./YAxis-Dz_QcYJL.js";import{B as x}from"./Brush-DmqLV7SW.js";import{B as c}from"./Bar-CDU3sqEd.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cw-HJkfr.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CmZ0AFo5.js";import"./index-reVhAdyc.js";import"./index-BOGTtfKZ.js";import"./RechartsWrapper-BQNZxPYn.js";import"./axisSelectors-DKexpeJ7.js";import"./polarAxisSelectors-CpEVGqXV.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-6R_yrG4V.js";import"./index-zWwYEWBT.js";import"./renderedTicksSlice-BANnQDmg.js";import"./index-CtZMxFN8.js";import"./fillDefinitions-BnjcrpeN.js";import"./CartesianChart-BUH98T-d.js";import"./chartDataContext-BeR8GONO.js";import"./CategoricalChart-DWgdSHRZ.js";import"./CartesianAxis-DARtbG8i.js";import"./tags-1ets24TJ.js";import"./Layer-CV1i_0xO.js";import"./Text-CWx3oqgm.js";import"./ZIndexLayer-Cd5_NVAu.js";import"./Label-CxDFKGX8.js";import"./types-Co7EsoIu.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-B28XA2Pl.js";import"./Rectangle-B2ZAs4TF.js";import"./useAnimationId-5g03nuKF.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BUHVyGDh.js";import"./tooltipContext-DZj_kKsV.js";import"./ErrorBarContext-DFd1DZv5.js";import"./activeStyles-C3Ys_DtN.js";import"./SetGraphicalItem-1aEDOQvH.js";import"./getZIndexFromUnknown-D0UN2TTh.js";import"./useEffectiveDataKey-Dfbbjg3P.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
