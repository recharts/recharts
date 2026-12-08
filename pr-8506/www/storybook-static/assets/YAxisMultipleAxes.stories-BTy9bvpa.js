import{R as t}from"./iframe-Dg962OOE.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-BvoU4DF0.js";import{R as l}from"./zIndexSlice-NEUv1nSG.js";import{C as x}from"./ComposedChart-Bux-s6Dg.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BCQ7dLqP.js";import{L as a}from"./Line-DUqg3sDT.js";import{X as c}from"./XAxis-B4eBpFhr.js";import{T as g}from"./Tooltip-CrHdPw_o.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dk372i2S.js";import"./get-cmkoey9f.js";import"./Label-6z6vnijk.js";import"./Text-B_LuojxQ.js";import"./ZIndexLayer-Bzv5NFAf.js";import"./index-DsC_2qE7.js";import"./index-CYxIf5h3.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BqEi16ba.js";import"./redux-toolkit.esm-BNgRbfxm.js";import"./axisSelectors-DHXsc6dX.js";import"./diverging-BkEah9JZ.js";import"./CartesianAxis-eMhrNBLc.js";import"./Layer-CyG9CQx4.js";import"./types-B5Jiho_R.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BSynn5Xr.js";import"./index-C4iOi5-m.js";import"./index-BgHSLIrK.js";import"./RechartsWrapper-h6FxJx0I.js";import"./index-CNAJWgRh.js";import"./fillDefinitions-DRAvggfX.js";import"./CartesianChart-CuFCngbl.js";import"./chartDataContext-DLlBwovh.js";import"./CategoricalChart-ZJNf7ers.js";import"./dataEntryStyles-g17TAK6Z.js";import"./Rectangle-BVXFvntQ.js";import"./useAnimationId-B_p9iaPp.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BACljKSu.js";import"./tooltipContext-D93C8QK1.js";import"./ErrorBarContext-BR_4YG5f.js";import"./activeStyles-CNe184qR.js";import"./SetGraphicalItem-0za3WpfG.js";import"./getZIndexFromUnknown-CZVfRwzU.js";import"./useEffectiveDataKey-kM_jF42p.js";import"./useZoomAwareAnimation-B6vsLUn3.js";import"./omit-ehYUwmja.js";import"./isArguments-_UahSLK6.js";import"./getRadiusAndStrokeWidthFromDot-ttyw2wX1.js";import"./Curve-ut59z3Ex.js";import"./step-xmw-RAxf.js";import"./path-BBMZd4YL.js";import"./ActivePoints-D3FQucVp.js";import"./Dot-NrzofYqF.js";import"./Symbols-Cu0ntohX.js";import"./symbol-Bqzk9znQ.js";import"./getUniqPayload-DJdwIAF1.js";import"./uniqBy-CX3wqu0J.js";import"./iteratee-DinSIdW3.js";import"./Cross-D5Qn4xEu.js";import"./Sector-iCl1VkAs.js";const Mt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
