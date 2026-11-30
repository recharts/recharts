import{R as t}from"./iframe-DzctL-io.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-C_CcjPbz.js";import{B as p}from"./BarChart-D48muElV.js";import{X as l}from"./XAxis-CtmcOFYI.js";import{Y as h}from"./YAxis-BdsbTlN6.js";import{B as x}from"./Brush-CA1Wsr6d.js";import{B as c}from"./Bar-oUZAt8aw.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CQwXoPmg.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-Cm_VK35t.js";import"./index-BvpAkJXW.js";import"./index-BgCwlXEI.js";import"./RechartsWrapper-Bp7cqU54.js";import"./axisSelectors-Bv8VGyNb.js";import"./polarAxisSelectors-khRYpj_3.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-foMpXXTb.js";import"./index-BSgjLP64.js";import"./index-KwPuOxaG.js";import"./renderedTicksSlice-B7uu4mDL.js";import"./index-BJL6DVaV.js";import"./fillDefinitions-SOwDLjci.js";import"./CartesianChart-DaGHullx.js";import"./chartDataContext-BgUXdIod.js";import"./CategoricalChart-iAiyPvwz.js";import"./CartesianAxis-CnodBHim.js";import"./Layer-BjkMlBdU.js";import"./Text-CLM2iP5Z.js";import"./ZIndexLayer-fXqm8S09.js";import"./Label-DBnD10yb.js";import"./types-BOyOGi4v.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./dataEntryStyles-Dd-j8I0z.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-n7MfmOib.js";import"./useAnimationId-CT3wDPUa.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DNBdLUJk.js";import"./tooltipContext-Cf0P0G1O.js";import"./ErrorBarContext-FR7Zbupw.js";import"./activeStyles-Da3uI_4r.js";import"./SetGraphicalItem-CV8E1SeS.js";import"./getZIndexFromUnknown-BcFVGGp-.js";import"./useEffectiveDataKey-B5IlNISf.js";import"./omit-C7z-AeZl.js";import"./isArguments-yB-y1yaH.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
