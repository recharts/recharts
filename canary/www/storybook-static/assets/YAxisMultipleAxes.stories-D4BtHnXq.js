import{R as t}from"./iframe-B9m2Iz7A.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-CZCYkdZL.js";import{R as l}from"./zIndexSlice-FvTaWOHa.js";import{C as x}from"./ComposedChart-CS9sksx6.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-4KOxQIkx.js";import{L as a}from"./Line-DLBUgq29.js";import{X as c}from"./XAxis-DHnFj2y3.js";import{T as g}from"./Tooltip-uEnybpHb.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BDvvGxIx.js";import"./get-DleaNqK5.js";import"./Label-Bxc6jaDQ.js";import"./Text-qotCEX6s.js";import"./ZIndexLayer-DAyIWMeP.js";import"./index-bQKS3wQi.js";import"./index-g2AztlRL.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-C47qH3gO.js";import"./redux-toolkit.esm-Wrs5NIoK.js";import"./axisSelectors-H5phqgna.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DXyh77bs.js";import"./Layer-B2dydQU4.js";import"./types-Ch8LlB0o.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-NtNct4c1.js";import"./index-B0-wO70p.js";import"./index-DOBQCFAu.js";import"./RechartsWrapper-BjxGvtn_.js";import"./index-B-xpGHNj.js";import"./fillDefinitions-lSV3dAwh.js";import"./CartesianChart-DEmm_dBl.js";import"./chartDataContext-Z54YJtwd.js";import"./CategoricalChart--Ix8CiH-.js";import"./dataEntryStyles-C5Mrx4-O.js";import"./Rectangle-0luha0lh.js";import"./useAnimationId-BX8efTy9.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-QxUZZH1N.js";import"./tooltipContext-Ctpljqg1.js";import"./ErrorBarContext-mSesIbVW.js";import"./activeStyles-DHVO37BV.js";import"./SetGraphicalItem-BevHar7t.js";import"./getZIndexFromUnknown-DINjARGP.js";import"./useEffectiveDataKey-fZjEMFyq.js";import"./useZoomAwareAnimation-D-BPdXGE.js";import"./omit-eUmhVroZ.js";import"./isArguments-CkKDNr1L.js";import"./toFinite-C8RTRdg6.js";import"./getRadiusAndStrokeWidthFromDot-BLkIY3Dk.js";import"./Curve-CyCcJ3kH.js";import"./step-VgklYUtt.js";import"./path-BBMZd4YL.js";import"./ActivePoints-4g8s5O0W.js";import"./Dot-zsD3f83X.js";import"./Symbols-BrjeQde4.js";import"./symbol-46650KDy.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DPYO8qIG.js";import"./Sector-CJaS9hIR.js";const Mt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
