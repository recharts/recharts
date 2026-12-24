import{R as t}from"./iframe-D7h_Z_ht.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-B7z0ELT6.js";import{R as l}from"./zIndexSlice-BUAQQWe7.js";import{C as x}from"./ComposedChart-BKeHqjVD.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-C69oOOE5.js";import{L as a}from"./Line-CCBsqJUI.js";import{X as c}from"./XAxis-BO1YbX5l.js";import{T as g}from"./Tooltip-DqqUIcNQ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-5YcygvNu.js";import"./get-DkFe6FfX.js";import"./Label-DiRGns98.js";import"./Text-CfLM8vWI.js";import"./ZIndexLayer-ChB-7KyC.js";import"./index-CFyNdwoc.js";import"./index-Cc0w0nkG.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-OaqRT5wJ.js";import"./redux-toolkit.esm-DZwfrWqz.js";import"./axisSelectors-CjAHlDKA.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-J6_-Ib0M.js";import"./tags-1ets24TJ.js";import"./Layer-CfCsBtVj.js";import"./types-Dr2q8w79.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DMY97LEA.js";import"./index-CgAc3wko.js";import"./index-CGfMGVR1.js";import"./RechartsWrapper-CyS-IfNI.js";import"./index-CEyZxilJ.js";import"./fillDefinitions-BuTK_EUu.js";import"./CartesianChart-RMGafVa_.js";import"./chartDataContext-BXrR5q5s.js";import"./CategoricalChart-DIKVAXtb.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-NTgeWeh4.js";import"./Rectangle-BDidp7q7.js";import"./useAnimationId-DPOUMplt.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-7b8jK7rB.js";import"./tooltipContext-CpAltYNh.js";import"./ErrorBarContext-BkkQ4wxk.js";import"./activeStyles-DP355ZS2.js";import"./SetGraphicalItem-DUUdsTB-.js";import"./getZIndexFromUnknown-BXbqa4lx.js";import"./useEffectiveDataKey-DrLN8Pz_.js";import"./useIsDotOffScreen-7dIOFjZ5.js";import"./Curve-CEgayIHl.js";import"./step-D98C0ftq.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BJR9i3kt.js";import"./Dot-a2WoAui-.js";import"./Symbols-DmM_6TIV.js";import"./symbol-1ga8E9gZ.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Dl-PSZ0J.js";import"./Sector-Bv3PGfuw.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
