import{R as t}from"./iframe-BcqZsjTO.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-Dfaz2yO2.js";import{R as l}from"./zIndexSlice-cfroTAuE.js";import{C as x}from"./ComposedChart-CovMNaZK.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-YcCeuFUH.js";import{L as a}from"./Line-BnIjdAQ_.js";import{X as c}from"./XAxis-CfGiz9fC.js";import{T as g}from"./Tooltip-3tJW7HuV.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B-IXJGFr.js";import"./get-cmkoey9f.js";import"./Label-DbcpUAKv.js";import"./Text-BbhTjt4c.js";import"./ZIndexLayer-r_BkmvU_.js";import"./index-CFKVC7gg.js";import"./index-BI5DIn_8.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CE7B_XEZ.js";import"./redux-toolkit.esm-B7ZfOxFW.js";import"./axisSelectors-C-lTngRB.js";import"./diverging-C5qpdJFK.js";import"./CartesianAxis-Dx_CoslD.js";import"./Layer-BKsGy2av.js";import"./types-CfXFSA-T.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DL_K6Uft.js";import"./index-B8x3kL28.js";import"./index-CH8RyzoC.js";import"./RechartsWrapper-CkNHsYL7.js";import"./index-JFXGPfFk.js";import"./fillDefinitions-suK_LkZt.js";import"./CartesianChart-5hrkxVEv.js";import"./chartDataContext-D2dV_-Oi.js";import"./CategoricalChart-D37XK35U.js";import"./dataEntryStyles-DOOr7Nl7.js";import"./Rectangle-AxBKUkVJ.js";import"./useAnimationId-5bcN8E98.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DCWezKZ0.js";import"./tooltipContext-D23czj1R.js";import"./ErrorBarContext-ru-3GiyE.js";import"./activeStyles-C5sRR6Wp.js";import"./SetGraphicalItem-DjSitlxm.js";import"./getZIndexFromUnknown-CgdZn05R.js";import"./useEffectiveDataKey-C_0nSbll.js";import"./useZoomAwareAnimation-BW0rilc7.js";import"./omit-akJo8cD9.js";import"./isArguments-CdIeqfol.js";import"./getRadiusAndStrokeWidthFromDot-eTm9YtI3.js";import"./Curve-C8N7DgOM.js";import"./step-BRXIPJjj.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BDS898-D.js";import"./Dot-C4-mt3TJ.js";import"./Symbols--l7g9Olq.js";import"./symbol-DLh4Xxdl.js";import"./getUniqPayload-CbyIqNkj.js";import"./uniqBy-DAZ38UFB.js";import"./iteratee-BsIhTxVb.js";import"./Cross-DWFXkiVy.js";import"./Sector-BlUnHhCk.js";const Mt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
