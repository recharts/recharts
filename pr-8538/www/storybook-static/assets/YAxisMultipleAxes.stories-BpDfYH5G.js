import{R as t}from"./iframe-BMava3DE.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-zPLuZUNH.js";import{R as l}from"./zIndexSlice-CApKp078.js";import{C as x}from"./ComposedChart-2xQgA60a.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-p2gzNvJN.js";import{L as a}from"./Line-7-_eboZ6.js";import{X as c}from"./XAxis-ByXclSB-.js";import{T as g}from"./Tooltip-C_kdUcb8.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-4fyMmEhK.js";import"./get-DkFe6FfX.js";import"./Label-CpRH5H92.js";import"./Text-bnbASbOY.js";import"./ZIndexLayer-7_ZkvGgu.js";import"./index-Dosbcytq.js";import"./index-ZmR1rOs6.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CkkTN-Em.js";import"./redux-toolkit.esm-BKApAzqy.js";import"./axisSelectors-pTfBsWlI.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DDhg9nJ3.js";import"./tags-1ets24TJ.js";import"./Layer-DmWs44o6.js";import"./types-6Q69U2CS.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DzORy50D.js";import"./index-Gpgm8KG0.js";import"./index-COTgvlHN.js";import"./RechartsWrapper-Dmivv9eX.js";import"./index-BZeoE-2F.js";import"./fillDefinitions-CiSF6uK4.js";import"./CartesianChart-Cl8Etp44.js";import"./chartDataContext-BozKVY4l.js";import"./CategoricalChart-nUPLIK49.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-00TcN170.js";import"./Rectangle-CwzM5MV_.js";import"./useAnimationId-DSBBnBTb.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DWsyoTGP.js";import"./tooltipContext-BCQIBzj2.js";import"./ErrorBarContext-BkmMld2w.js";import"./activeStyles-CvGFeNc-.js";import"./SetGraphicalItem-BCUwGc3b.js";import"./getZIndexFromUnknown-i8s4w9Yv.js";import"./useEffectiveDataKey-CVrdhLZG.js";import"./getRadiusAndStrokeWidthFromDot-CfbOXwsp.js";import"./Curve-CPLHqkPW.js";import"./step-BOm4Z1hj.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CU7Pas-1.js";import"./Dot-DLxVRd_l.js";import"./Symbols-DxQx_7BC.js";import"./symbol-D59aXtWK.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-n8PC1Btr.js";import"./Sector-DcqTiFxS.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
