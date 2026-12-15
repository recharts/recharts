import{R as t}from"./iframe-DX1C031P.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-BwW2KKfZ.js";import{R as l}from"./zIndexSlice-ClgxFEjK.js";import{C as x}from"./ComposedChart-CHoQxLTv.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-C2sc5OZD.js";import{L as a}from"./Line-IF5I0TuD.js";import{X as c}from"./XAxis-CkU9QqiF.js";import{T as g}from"./Tooltip-BgC0iN7b.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Do2sCwWs.js";import"./get-DkFe6FfX.js";import"./Label-D5jcQE2Y.js";import"./Text-Dhkt1ePX.js";import"./ZIndexLayer-Gqzmj7X0.js";import"./index-CEKXG0_t.js";import"./index-eMfV3nUA.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DlE1RMO-.js";import"./redux-toolkit.esm-C6eERoWM.js";import"./axisSelectors-CEI7oiQA.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-jgzAUQDk.js";import"./tags-1ets24TJ.js";import"./Layer-DyYN9Jbv.js";import"./types-CoAU7pAj.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DmjfKYNA.js";import"./index-3l5KI9z8.js";import"./index-74kwM8Uf.js";import"./RechartsWrapper-BUMEj2zl.js";import"./index-D2aMILWy.js";import"./fillDefinitions-BJIVAvqa.js";import"./CartesianChart-DLJKxMgv.js";import"./chartDataContext-DeBPoQjo.js";import"./CategoricalChart-DKvmrdoN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BDo1UwOH.js";import"./Rectangle-BY-oiTep.js";import"./useAnimationId-QzzsaYWI.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D-IGAWqu.js";import"./tooltipContext-B6cHfXZB.js";import"./ErrorBarContext-BWOaqxHI.js";import"./activeStyles-Cmjd_HAr.js";import"./SetGraphicalItem-vc6bJ_l3.js";import"./getZIndexFromUnknown-Dwhez9Be.js";import"./useEffectiveDataKey-D4Uk7g0U.js";import"./getRadiusAndStrokeWidthFromDot-D0LAEcsi.js";import"./Curve-CPyclN1-.js";import"./step-BKIP4o3w.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CaWuJbIJ.js";import"./Dot-SQ5C3fcx.js";import"./Symbols-CVz-ojDl.js";import"./symbol-BB_di9zJ.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DAqO5txu.js";import"./Sector-Do77mhrj.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
