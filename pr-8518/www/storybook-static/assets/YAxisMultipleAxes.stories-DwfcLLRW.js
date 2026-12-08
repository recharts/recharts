import{R as t}from"./iframe-xDBaokCP.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-BtnD0pdr.js";import{R as l}from"./zIndexSlice-BrM1mO7F.js";import{C as x}from"./ComposedChart-CIErSCPf.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CikLhQyH.js";import{L as a}from"./Line-CislrlHb.js";import{X as c}from"./XAxis-DIameJdd.js";import{T as g}from"./Tooltip-CcvZ_WCq.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-8__2qJ7N.js";import"./get-cmkoey9f.js";import"./Label-BDkBpRjV.js";import"./Text-CBcnwdOV.js";import"./ZIndexLayer-Dp1AD7sx.js";import"./index-CSPAqILl.js";import"./index-lLFH5vYP.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-y5vIoozE.js";import"./redux-toolkit.esm-BxZuSM33.js";import"./axisSelectors-DFwpXvWA.js";import"./diverging-Umeuj8ys.js";import"./CartesianAxis-CTzruFJP.js";import"./Layer-Dm7-BIr7.js";import"./types-CwYUXJcI.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-B5Qmdeme.js";import"./index-DUsveqUC.js";import"./index-B_Drr7Vk.js";import"./RechartsWrapper-CFQwLCoz.js";import"./index-JA2y0-tk.js";import"./fillDefinitions-BVY1iMGE.js";import"./CartesianChart-DzXrqEz9.js";import"./chartDataContext-CYrRpDaa.js";import"./CategoricalChart-DYCc_6a4.js";import"./dataEntryStyles-BnI4doyJ.js";import"./Rectangle-Bui4CZIZ.js";import"./useAnimationId-CYcau3ig.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-ktgdE7WL.js";import"./tooltipContext-BnLTV9X2.js";import"./ErrorBarContext-83UWue5C.js";import"./activeStyles-D8FynWSc.js";import"./SetGraphicalItem-D_xU8PyW.js";import"./getZIndexFromUnknown-BbXs-2qS.js";import"./useEffectiveDataKey-DxiYPFkw.js";import"./useZoomAwareAnimation-C3uV5GXl.js";import"./omit-HN0tlbdO.js";import"./isArguments-Bym8ysrP.js";import"./getRadiusAndStrokeWidthFromDot-DQwZp6rz.js";import"./Curve-BMA4wWe-.js";import"./step-BqY7N9BB.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BDnieeeA.js";import"./Dot-J4eYK64f.js";import"./Symbols-x4-MlYZ7.js";import"./symbol-DaWlGG8K.js";import"./getUniqPayload-5uhs3SNV.js";import"./uniqBy-Bsc-uHSd.js";import"./iteratee-B28bXiKO.js";import"./Cross-D9s7AbMX.js";import"./Sector-BC4zX1OK.js";const Mt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
