import{R as t}from"./iframe-BY-iREL8.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-D0Q18cXE.js";import{R as l}from"./zIndexSlice-DWJwVw3x.js";import{C as x}from"./ComposedChart-_W1BRvXr.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DwyaVqOO.js";import{L as a}from"./Line-Xe3Z3ZWE.js";import{X as c}from"./XAxis-Bznp-rOV.js";import{T as g}from"./Tooltip-v6q_cI2p.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D_v_fIZB.js";import"./get-cmkoey9f.js";import"./Label-3s5u3DKH.js";import"./Text-CoG881tD.js";import"./ZIndexLayer-WXrNRI4J.js";import"./index-D1TVccWr.js";import"./index-BwxvpEs-.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-it8dXnl7.js";import"./redux-toolkit.esm-DsWzmxjJ.js";import"./axisSelectors-DKxacYqX.js";import"./diverging-ChUVg4ZN.js";import"./CartesianAxis-BLiVZy7X.js";import"./Layer-CV7l8J0l.js";import"./types-CDyfbEas.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-xitdyvdR.js";import"./index-Bs7uQamf.js";import"./index-lkmwGu-q.js";import"./RechartsWrapper-CVSSc6go.js";import"./index-DCLVyw2F.js";import"./fillDefinitions-WNOz3HcK.js";import"./CartesianChart-DI3ayuUf.js";import"./chartDataContext-BBdhu34f.js";import"./CategoricalChart-BJKGKOmi.js";import"./dataEntryStyles-C2iRDb4X.js";import"./Rectangle-Bmr198k-.js";import"./useAnimationId-CclqBAIZ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-HR8S_f_j.js";import"./tooltipContext-eKzrByHM.js";import"./ErrorBarContext-BSqqxi5n.js";import"./activeStyles-C1_ayVYl.js";import"./SetGraphicalItem-c8D51SkF.js";import"./getZIndexFromUnknown-DYsyUjo2.js";import"./useEffectiveDataKey-vfvgQa3d.js";import"./useZoomAwareAnimation-BSbleA2W.js";import"./omit-Ck7Iz6M9.js";import"./isArguments-C7VSHx9T.js";import"./getRadiusAndStrokeWidthFromDot-Dca651Th.js";import"./Curve-DaqILGpI.js";import"./step-BhfNkSpL.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BV_Vfv3d.js";import"./Dot-D3P_1waQ.js";import"./Symbols-BcYxK7Qo.js";import"./symbol-CK_dTTBU.js";import"./getUniqPayload-DEliQXf4.js";import"./uniqBy-DLqJ2uGx.js";import"./iteratee-D9gYN8c1.js";import"./Cross-Cne3WJSS.js";import"./Sector-CGE8lqOV.js";const Mt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Rt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Rt as __namedExportsOrder,Mt as default};
