import{R as t}from"./iframe-QX-bQRsU.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-CRFN8kf0.js";import{R as l}from"./zIndexSlice-DEGv2dDo.js";import{C as x}from"./ComposedChart-DFniAMXk.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CfXCPZ1a.js";import{L as a}from"./Line-3meFECOO.js";import{X as c}from"./XAxis-CqzKjEa9.js";import{T as g}from"./Tooltip-Bw5WAhY2.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-uHapTr83.js";import"./get-DkFe6FfX.js";import"./Label-6akp9AwF.js";import"./Text-3yCeb6WP.js";import"./ZIndexLayer-BLROuyEU.js";import"./index-DsljJ1a8.js";import"./index-CHJp3GS-.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-nw-DU_r8.js";import"./redux-toolkit.esm-CHCSlcbQ.js";import"./axisSelectors-CwCpZfMO.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-C1ydxxop.js";import"./tags-1ets24TJ.js";import"./Layer-PG0n9F4U.js";import"./types-B4tkb_c1.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BgUDZIn1.js";import"./index-XYgcbepz.js";import"./index-BlDslW80.js";import"./RechartsWrapper-BxThTVOI.js";import"./index-Cni-jCcN.js";import"./fillDefinitions-DB49e9J3.js";import"./CartesianChart-DYrwJXPl.js";import"./chartDataContext-GGEwBszj.js";import"./CategoricalChart-9il-ZWIq.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CkLM9C4Q.js";import"./Rectangle-C10dcVnc.js";import"./useAnimationId-D9GnBv9l.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CDIa3G6s.js";import"./tooltipContext-Bklt0Wn4.js";import"./ErrorBarContext-CZIKqM99.js";import"./activeStyles-CLOKCw78.js";import"./SetGraphicalItem-CXoqBTFe.js";import"./getZIndexFromUnknown-Cd1Vr0E2.js";import"./useEffectiveDataKey-CVP1cgNe.js";import"./getMaxDotSize-B4pJYeks.js";import"./Curve-PtRZAwqi.js";import"./step-BfYUg_Ub.js";import"./path-BBMZd4YL.js";import"./ActivePoints-ptprUIK7.js";import"./Dot-BhsrTl53.js";import"./Symbols-Bt0W_aga.js";import"./symbol-CDa_0UUA.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Bf_UMcab.js";import"./Sector-CgGsEfYP.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
