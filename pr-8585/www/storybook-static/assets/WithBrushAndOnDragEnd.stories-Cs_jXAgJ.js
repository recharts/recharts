import{R as t}from"./iframe-Dyt_QbkA.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-DNxkzd79.js";import{B as p}from"./BarChart-DSslox6-.js";import{X as l}from"./XAxis-Dj9VPzsX.js";import{Y as h}from"./YAxis-BYtD6eSc.js";import{B as x}from"./Brush-BmLDoNX2.js";import{B as c}from"./Bar-HHD_ke8f.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DEUFXFpP.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DDiQhSLi.js";import"./index-DDeEtdT1.js";import"./index-BVxPVNDb.js";import"./RechartsWrapper-40v_iH86.js";import"./axisSelectors-sKzdmKaU.js";import"./polarAxisSelectors-BBUS-fCO.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DrYbbaru.js";import"./index-CGMCBYBl.js";import"./renderedTicksSlice-bnzsxvbl.js";import"./index-CV3VEnRW.js";import"./fillDefinitions-DvXcEfYo.js";import"./CartesianChart-C1va3cOc.js";import"./chartDataContext-c59IpMHB.js";import"./CategoricalChart-oVW5zCI5.js";import"./CartesianAxis-B5Q1DENx.js";import"./tags-1ets24TJ.js";import"./Layer-B4EOol-W.js";import"./Text-kSJ17DqL.js";import"./ZIndexLayer-Buy5B2c2.js";import"./Label-CJ4GZIlc.js";import"./types-DbFCsF4M.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CHYNEsgq.js";import"./Rectangle-BlcbLKzA.js";import"./useAnimationId-Bf4fdX0M.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BD-XIS_J.js";import"./tooltipContext-R5KVMz8i.js";import"./ErrorBarContext-CBg5taTe.js";import"./activeStyles-DfIK1zsw.js";import"./SetGraphicalItem-D9IzQ4no.js";import"./getZIndexFromUnknown-h3tengf4.js";import"./useEffectiveDataKey-BBsNh3E2.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
