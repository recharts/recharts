import{R as t}from"./iframe-DeebgLal.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-xEAGR5MB.js";import{R as l}from"./zIndexSlice-COx_6zQ2.js";import{C as x}from"./ComposedChart-PPS-t17b.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-tTfoaF0G.js";import{L as a}from"./Line-C2PeRWeT.js";import{X as c}from"./XAxis-CXwC9fK5.js";import{T as g}from"./Tooltip-MxgV97hJ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BF_Ik0EN.js";import"./get-DkFe6FfX.js";import"./Label-DP6mEX__.js";import"./Text-B5JiLPeR.js";import"./ZIndexLayer-Csp3jnXC.js";import"./index-C-4pVl2r.js";import"./index-CMgEyQvv.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-dSOWPi2z.js";import"./redux-toolkit.esm-yVAqzkvl.js";import"./axisSelectors-BgHuXk5E.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DNY8_xEI.js";import"./tags-1ets24TJ.js";import"./Layer-C1H2TXeb.js";import"./types-Cw4oBOhT.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BLMkyz5A.js";import"./index-BzqwJfmv.js";import"./index-CEQe_rUR.js";import"./RechartsWrapper-Zs5ASBRm.js";import"./index-BEfqcz7H.js";import"./fillDefinitions-CchhGDS9.js";import"./CartesianChart-CSp4WA40.js";import"./chartDataContext-k836aLI8.js";import"./CategoricalChart-BOYsLQ6Y.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CwnZy3uF.js";import"./Rectangle-xv9VpkCc.js";import"./useAnimationId-ae5r3jJ8.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D9AoOZWQ.js";import"./tooltipContext-BgaliEka.js";import"./ErrorBarContext-DMX713TJ.js";import"./activeStyles-CqFYDsPv.js";import"./SetGraphicalItem-x0m_S020.js";import"./getZIndexFromUnknown-C5FdlfQf.js";import"./useEffectiveDataKey-CtjZAtMe.js";import"./getMaxDotSize-D4-Fmya1.js";import"./Curve-Ce7fegGX.js";import"./step-kQeiipgd.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CFlawSLv.js";import"./Dot-BYvoHKcM.js";import"./Symbols-cyDK3CYW.js";import"./symbol-CF9iXX5d.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DnyYMWf1.js";import"./Sector-BSVDFYf9.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
