import{R as t}from"./iframe-CEDAM_OW.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-D5w221WG.js";import{R as l}from"./zIndexSlice-DUvt0908.js";import{C as x}from"./ComposedChart-DHyyxp8e.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BnR8d6oe.js";import{L as a}from"./Line-D7u0Y4wa.js";import{X as c}from"./XAxis-BUElD5q2.js";import{T as g}from"./Tooltip-CZho5F6w.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CwrLkfpR.js";import"./get-DkFe6FfX.js";import"./Label-CFPndJbr.js";import"./Text-DnvPUf2T.js";import"./ZIndexLayer-DAS3_ORk.js";import"./index-BYUN4rDX.js";import"./index-adxZvUT6.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CkTTsWR7.js";import"./redux-toolkit.esm-D6EPPgnO.js";import"./axisSelectors-pcMUuXJx.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BhQd_Ml9.js";import"./tags-1ets24TJ.js";import"./Layer-DMhnn03c.js";import"./types-eJ8ViW_u.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BWblgyTL.js";import"./index-BdLHdyCo.js";import"./index-Dz06u99i.js";import"./RechartsWrapper-Dzo2Y5Fn.js";import"./index-DAXjGHJ9.js";import"./fillDefinitions-8KuVGW6F.js";import"./CartesianChart-DKxQvnux.js";import"./chartDataContext-GKY-aOqG.js";import"./CategoricalChart-CWg98kt3.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-9HYcITcs.js";import"./Rectangle-BwiUXSbR.js";import"./useAnimationId-CX4FsxfV.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D5RrendE.js";import"./tooltipContext-CaO44_xX.js";import"./ErrorBarContext-BYAZ02Cu.js";import"./activeStyles-DcrVcg1A.js";import"./SetGraphicalItem-D9MiaKKb.js";import"./getZIndexFromUnknown-D4X23a0d.js";import"./useEffectiveDataKey-26l42tJg.js";import"./getMaxDotSize-C9uca2IH.js";import"./Curve-C1To5Do6.js";import"./step-D2Eq9Vf_.js";import"./path-BBMZd4YL.js";import"./ActivePoints-QYxdIlsy.js";import"./Dot-wDWpRDfn.js";import"./Symbols-BTqIZlOH.js";import"./symbol-CVxmN9mb.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CfHTyQiY.js";import"./Sector-Cmd7pTxI.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
