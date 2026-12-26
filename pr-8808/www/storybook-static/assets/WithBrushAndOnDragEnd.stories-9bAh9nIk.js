import{R as t}from"./iframe-DUD-uB4O.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-By1U0qNX.js";import{B as p}from"./BarChart-Bgt-04Ng.js";import{X as l}from"./XAxis-QLDst6nG.js";import{Y as h}from"./YAxis-BuUd8vo8.js";import{B as x}from"./Brush-ixhUVnji.js";import{B as c}from"./Bar-RCaN_Nrm.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CSszjBQZ.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DZ-s9V6q.js";import"./index-BMPecP8L.js";import"./index-CvG4uDLh.js";import"./RechartsWrapper-CiLq18nN.js";import"./axisSelectors-BpgwLVQE.js";import"./polarAxisSelectors-DYJj_nYh.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CbeJenP9.js";import"./index-DuQ01_ZY.js";import"./renderedTicksSlice-BXKCsoSc.js";import"./index-B5EPGDhz.js";import"./fillDefinitions-ysmdhbhN.js";import"./CartesianChart-Byikr6fL.js";import"./chartDataContext-CEKGOiEV.js";import"./CategoricalChart-CGSd-NC4.js";import"./CartesianAxis-DySFUn8q.js";import"./tags-1ets24TJ.js";import"./Layer-CWfq21fP.js";import"./Text-Bfo8HTIY.js";import"./ZIndexLayer-BRpB44xV.js";import"./Label-BuVy4LTn.js";import"./types-D3_8juNB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-M1Tct6J-.js";import"./Rectangle-BzpQH1gF.js";import"./useAnimationId-Cbyy9OHS.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DRoOc_bH.js";import"./tooltipContext-DHAfSJMl.js";import"./ErrorBarContext-CTlFw9iI.js";import"./activeRowSelectors-Cb4kR3vt.js";import"./activeStyles-B16YkE4u.js";import"./SetGraphicalItem-CdLfU8aC.js";import"./getZIndexFromUnknown-BWUVT2a3.js";import"./useEffectiveDataKey-CHB_Z3PO.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
