import{R as e}from"./iframe-BMava3DE.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-ByXclSB-.js";import{R as h}from"./zIndexSlice-CApKp078.js";import{C as g}from"./ComposedChart-2xQgA60a.js";import{L as x}from"./Line-7-_eboZ6.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-C_kdUcb8.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-4fyMmEhK.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-DDhg9nJ3.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-BKApAzqy.js";import"./index-Dosbcytq.js";import"./index-ZmR1rOs6.js";import"./Layer-DmWs44o6.js";import"./Text-bnbASbOY.js";import"./ZIndexLayer-7_ZkvGgu.js";import"./Label-CpRH5H92.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CkkTN-Em.js";import"./types-6Q69U2CS.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DzORy50D.js";import"./index-Gpgm8KG0.js";import"./index-COTgvlHN.js";import"./axisSelectors-pTfBsWlI.js";import"./RechartsWrapper-Dmivv9eX.js";import"./index-BZeoE-2F.js";import"./fillDefinitions-CiSF6uK4.js";import"./CartesianChart-Cl8Etp44.js";import"./chartDataContext-BozKVY4l.js";import"./CategoricalChart-nUPLIK49.js";import"./getRadiusAndStrokeWidthFromDot-CfbOXwsp.js";import"./Curve-CPLHqkPW.js";import"./step-BOm4Z1hj.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DSBBnBTb.js";import"./dataEntryStyles-00TcN170.js";import"./ActivePoints-CU7Pas-1.js";import"./Dot-DLxVRd_l.js";import"./activeStyles-CvGFeNc-.js";import"./Symbols-DxQx_7BC.js";import"./symbol-D59aXtWK.js";import"./ErrorBarContext-BkmMld2w.js";import"./SetGraphicalItem-BCUwGc3b.js";import"./ActiveShapeUtils-DWsyoTGP.js";import"./useEffectiveDataKey-CVrdhLZG.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-n8PC1Btr.js";import"./Rectangle-CwzM5MV_.js";import"./util-Dxo8gN5i.js";import"./Sector-DcqTiFxS.js";const Ht={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},It=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
  ...StoryTemplate,
  parameters: {
    controls: {
      include: ['type', 'scale', 'domain', 'data']
    }
  },
  argTypes: {
    scale: {
      options: [undefined, 'auto', 'ordinal', 'time', 'point', 'linear'],
      control: {
        type: 'radio'
      }
    },
    type: {
      options: [undefined, 'category', 'number'],
      control: {
        type: 'radio'
      }
    }
  }
}`,...(u=(l=i.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var d,f,y;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  ...StoryTemplate,
  render: (args: Args) => {
    const timeValues = args.data.map(row => row.x);
    // The d3 scaleTime domain requires numeric values
    const numericValues = timeValues.map(time => time.valueOf());
    // With .nice() we extend the domain nicely.
    const timeScale = scaleTime().domain([Math.min(...numericValues), Math.max(...numericValues)]).nice();
    const xAxisArgs: XAxisProps = {
      domain: timeScale.domain().map(date => date.valueOf()),
      // @ts-expect-error we need to wrap the d3 scales in unified interface
      scale: timeScale,
      type: 'number',
      ticks: timeScale.ticks(5).map(date => date.valueOf()),
      tickFormatter: multiFormat
    };
    return <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={timeData} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }}>
          <XAxis dataKey="x" {...args} {...xAxisArgs} />
          <Line dataKey="y" />
          <Tooltip />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  parameters: {
    controls: {
      include: ['data']
    }
  }
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,It as __namedExportsOrder,Ht as default};
