import{R as t}from"./iframe-CIMp-HkY.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-aRd3xXhL.js";import{R as l}from"./zIndexSlice-DISLQLAT.js";import{C as x}from"./ComposedChart-BQgT8hNi.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-C1s-ziZX.js";import{L as a}from"./Line-Ste2fdZ2.js";import{X as c}from"./XAxis-CUO0oaUe.js";import{T as g}from"./Tooltip-A_wkPKa3.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cpm5A8Sb.js";import"./get-DkFe6FfX.js";import"./Label-DpDWA95M.js";import"./Text-BDjBHG4o.js";import"./ZIndexLayer-5rt-DVi2.js";import"./index-DpdqKBfb.js";import"./index-CJ-ZEkC-.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BNpkcZiG.js";import"./redux-toolkit.esm-DVOp4FvO.js";import"./axisSelectors-DjBr709o.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CchmnNnQ.js";import"./tags-1ets24TJ.js";import"./Layer-DeG15ZTs.js";import"./types-C1JrZNsU.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BphhEPPG.js";import"./index-D6CngCdM.js";import"./index-C0IyieNe.js";import"./RechartsWrapper-C-giC2GA.js";import"./index-BHKxwkSS.js";import"./fillDefinitions-DORMw-eX.js";import"./CartesianChart-DqNMRKDi.js";import"./chartDataContext-D1_G-USB.js";import"./CategoricalChart-DPVj83AT.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BPNoRycV.js";import"./Rectangle-Dk7nBQom.js";import"./useAnimationId-BfDw3FAi.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CNJGne9Z.js";import"./tooltipContext-DiEhFjn0.js";import"./ErrorBarContext-U9MIu6FQ.js";import"./activeStyles-D58RloD1.js";import"./SetGraphicalItem-D9Z8e6Mf.js";import"./getZIndexFromUnknown-BcLtrY0o.js";import"./useEffectiveDataKey-FOpjEjCM.js";import"./getRadiusAndStrokeWidthFromDot-BjhCCgU5.js";import"./Curve-ZRu7ax33.js";import"./step-9xB8hErs.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BMl_D1cr.js";import"./Dot-DmE4tN1b.js";import"./Symbols-D63v5HWL.js";import"./symbol-CM6Ymgnb.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DNwbz3Dh.js";import"./Sector-BqRVobsU.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
