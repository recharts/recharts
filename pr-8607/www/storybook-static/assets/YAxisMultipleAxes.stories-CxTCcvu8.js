import{R as t}from"./iframe-Bsiqf5L9.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-CDBDFCVT.js";import{R as l}from"./zIndexSlice-BtFxdVVn.js";import{C as x}from"./ComposedChart-CJhLyP6r.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-Bn9rs_0x.js";import{L as a}from"./Line-FoJmleSJ.js";import{X as c}from"./XAxis-BcndHFGD.js";import{T as g}from"./Tooltip-SO7HUCZ-.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-RiLnAocm.js";import"./get-DkFe6FfX.js";import"./Label-B0UTO_3e.js";import"./Text-jggmhcwn.js";import"./ZIndexLayer-DyICkgf2.js";import"./index-Q9jHvu5G.js";import"./index-tuKCILw5.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-mpL_KbA3.js";import"./redux-toolkit.esm-Dw1QhBQ3.js";import"./axisSelectors-CHOwGOcT.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DzyMJD6Y.js";import"./tags-1ets24TJ.js";import"./Layer-Dqt3Z0R9.js";import"./types-DGxwMWLN.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-N2rXVHvr.js";import"./index-CzZoZ92C.js";import"./index-x54Nc6U7.js";import"./RechartsWrapper-VTogq3Nj.js";import"./index-BEz1md2d.js";import"./fillDefinitions-CkkvUX9g.js";import"./CartesianChart-CbgVOqbr.js";import"./chartDataContext-0BvD4f3N.js";import"./CategoricalChart-DdHs2k1L.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BCzacjsc.js";import"./Rectangle-butS_t2J.js";import"./useAnimationId-CauM5rrq.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CkphYTFA.js";import"./tooltipContext-BMa8BuWj.js";import"./ErrorBarContext-DWG1ku8A.js";import"./activeStyles-Bmyi1TBi.js";import"./SetGraphicalItem-B2OES0_V.js";import"./getZIndexFromUnknown-BiBbK1aa.js";import"./useEffectiveDataKey-CkhX-iCr.js";import"./getRadiusAndStrokeWidthFromDot-C6E7KdT4.js";import"./Curve-CIh_YzAe.js";import"./step-BjEBKYKl.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CMhoDKzc.js";import"./Dot-CKNUsqIP.js";import"./Symbols-CKsZkyti.js";import"./symbol-DAiPaYKw.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DTqkdpGY.js";import"./Sector-DRXotpPN.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Kt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <article style={{
      display: 'flex',
      flexDirection: 'column'
    }}>
        <div style={{
        width: '100%'
      }}>
          <ResponsiveContainer width="100%" height={500}>
            <ComposedChart data={pageData}>
              <Bar dataKey="pv" fill="red" yAxisId="right" />
              <Bar dataKey="uv" fill="red" yAxisId="right-mirror" />
              <Line dataKey="amt" fill="green" yAxisId="left" />
              <Line dataKey="amt" fill="green" yAxisId="left-mirror" />

              <XAxis padding={{
              left: 50,
              right: 50
            }} dataKey="name" scale="band" />
              <YAxis {...args} yAxisId="left" orientation="left" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="left-mirror" orientation="left" mirror tickCount={8} />
              <YAxis {...args} yAxisId="right" orientation="right" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="right-mirror" orientation="right" mirror tickCount={20} />

              <Tooltip />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <h4>
          {\`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element\`}
        </h4>
      </article>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Kt as __namedExportsOrder,vt as default};
