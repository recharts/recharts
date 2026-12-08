import{R as t}from"./iframe-n0R-qo-k.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-SMYAPNBo.js";import{R as l}from"./zIndexSlice-DpQccXB6.js";import{C as x}from"./ComposedChart-C-SHYm07.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CU9k-Nh0.js";import{L as a}from"./Line-CoaD5qcu.js";import{X as c}from"./XAxis-Dk9-8pzu.js";import{T as g}from"./Tooltip-DXcsVtRa.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-bhGDHkDr.js";import"./get-cmkoey9f.js";import"./Label-BEkyf6a2.js";import"./Text-BYUE-jL5.js";import"./ZIndexLayer-B2KKnoXD.js";import"./index-DovuSZad.js";import"./index-DBYOdsOo.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-0QLi92rR.js";import"./redux-toolkit.esm-Cyt0sBUq.js";import"./axisSelectors-Bue7I1_Q.js";import"./diverging-DQYEoo1I.js";import"./CartesianAxis-CCgIoqS3.js";import"./Layer-BVRvFnRe.js";import"./types-C0Qdcf98.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CKYYXoWn.js";import"./index-DSWLQMKT.js";import"./index-nsvysoJC.js";import"./RechartsWrapper-BhpwyTwf.js";import"./index-BMVSfiYa.js";import"./fillDefinitions-BtsnS8ms.js";import"./CartesianChart-BruVIgE7.js";import"./chartDataContext-Br7Eh2Fh.js";import"./CategoricalChart-BqNqwvPR.js";import"./dataEntryStyles-B2F577YS.js";import"./Rectangle-0pC1KsTs.js";import"./useAnimationId-B4Tn4_vD.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-EWh2NXLU.js";import"./tooltipContext-B97V-qGA.js";import"./ErrorBarContext-D3nQt_w3.js";import"./activeStyles-DRXeQ7Ns.js";import"./SetGraphicalItem-CcSWAGPM.js";import"./getZIndexFromUnknown-DIIbcTx_.js";import"./useEffectiveDataKey-OLYrfqyN.js";import"./useZoomAwareAnimation-Bgi3VO3M.js";import"./omit-KFgisn08.js";import"./isArguments-vyF_Ms_Q.js";import"./getRadiusAndStrokeWidthFromDot-QTL7Cm8O.js";import"./Curve-D5BiVvLl.js";import"./step-C2f_oTK1.js";import"./path-BBMZd4YL.js";import"./ActivePoints-Dl6lfxRR.js";import"./Dot-m4jtuD0J.js";import"./Symbols-ZVrgrskp.js";import"./symbol-fCs5Sno8.js";import"./getUniqPayload-C4qpFTPH.js";import"./uniqBy-C9hM4Chc.js";import"./iteratee-D13Y98hF.js";import"./Cross-CQ34MOTv.js";import"./Sector-DQpCaAMz.js";const Mt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
